import express from 'express';
import Razorpay from 'razorpay';
import { Order, FoodItem, User, Canteen } from '../models/index.js';
import { authenticate, authorizeRole } from '../middleware/auth.js';

const router = express.Router();

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET
});

// Generate token number
const generateToken = () => {
  const prefix = 'TKN';
  const timestamp = Date.now().toString().slice(-6);
  const random = Math.floor(Math.random() * 1000).toString().padStart(3, '0');
  return `${prefix}${timestamp}${random}`;
};

// Create Razorpay order
router.post('/create-payment', authenticate, async (req, res) => {
  try {
    const { amount } = req.body;

    const options = {
      amount: amount * 100, // amount in paise
      currency: 'INR',
      receipt: `receipt_${Date.now()}`
    };

    const order = await razorpay.orders.create(options);
    res.json(order);
  } catch (error) {
    console.error('Payment creation error:', error);
    res.status(500).json({ message: 'Failed to create payment' });
  }
});

// Create order
router.post('/', authenticate, authorizeRole('student'), async (req, res) => {
  try {
    const { canteenId, items, totalAmount, paymentId } = req.body;

    // Verify items and calculate total
    const foodItemIds = items.map(item => item.foodItemId);
    const foodItems = await FoodItem.findAll({
      where: { id: foodItemIds }
    });

    const orderItems = items.map(item => {
      const foodItem = foodItems.find(f => f.id === parseInt(item.foodItemId));
      return {
        foodItemId: item.foodItemId,
        name: foodItem.name,
        quantity: item.quantity,
        price: parseFloat(foodItem.price)
      };
    });

    const calculatedTotal = orderItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    if (Math.abs(calculatedTotal - totalAmount) > 0.01) {
      return res.status(400).json({ message: 'Invalid total amount' });
    }

    const tokenNumber = generateToken();

    const order = await Order.create({
      tokenNumber,
      studentId: req.user.id,
      canteenId,
      items: orderItems,
      totalAmount,
      paymentId,
      paymentStatus: 'pending',
      status: 'payment_pending'
    });

    // Fetch full order with relationships
    const fullOrder = await Order.findByPk(order.id, {
      include: [
        { model: Canteen, as: 'canteen', attributes: ['name', 'location'] }
      ]
    });

    // Emit socket event to canteen owner
    const io = req.app.get('io');
    io.to(`canteen-${canteenId}`).emit('new-order', fullOrder);

    res.status(201).json(fullOrder);
  } catch (error) {
    console.error('Create order error:', error);
    res.status(500).json({ message: 'Failed to create order' });
  }
});

// Get student orders
router.get('/my-orders', authenticate, authorizeRole('student'), async (req, res) => {
  try {
    const orders = await Order.findAll({
      where: { studentId: req.user.id },
      include: [
        { model: Canteen, as: 'canteen', attributes: ['name', 'location'] }
      ],
      order: [['createdAt', 'DESC']]
    });

    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch orders' });
  }
});

// Get canteen orders
router.get('/canteen-orders', authenticate, authorizeRole('canteen_owner'), async (req, res) => {
  try {
    const { status } = req.query;
    const whereClause = { canteenId: req.user.canteenId };

    if (status) {
      whereClause.status = status;
    }

    const orders = await Order.findAll({
      where: whereClause,
      include: [
        { model: User, as: 'student', attributes: ['name', 'email'] }
      ],
      order: [['createdAt', 'DESC']]
    });

    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch orders' });
  }
});

// Verify payment (accept)
router.patch('/:id/verify-payment', authenticate, authorizeRole('canteen_owner'), async (req, res) => {
  try {
    const order = await Order.findOne({
      where: { id: req.params.id, canteenId: req.user.canteenId }
    });

    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    if (order.status !== 'payment_pending') {
      return res.status(400).json({ message: 'Order payment already verified' });
    }

    await order.update({
      paymentStatus: 'completed',
      status: 'pending'
    });

    const fullOrder = await Order.findByPk(order.id, {
      include: [
        { model: User, as: 'student', attributes: ['name', 'email'] }
      ]
    });

    // Emit socket event to student
    const io = req.app.get('io');
    io.to(`user-${order.studentId}`).emit('order-status-update', fullOrder);

    res.json(fullOrder);
  } catch (error) {
    console.error('Payment verification error:', error);
    res.status(500).json({ message: 'Failed to verify payment' });
  }
});

// Reject payment
router.patch('/:id/reject-payment', authenticate, authorizeRole('canteen_owner'), async (req, res) => {
  try {
    const order = await Order.findOne({
      where: { id: req.params.id, canteenId: req.user.canteenId }
    });

    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    if (order.status !== 'payment_pending') {
      return res.status(400).json({ message: 'Order payment already processed' });
    }

    await order.update({
      paymentStatus: 'failed',
      status: 'cancelled'
    });

    const fullOrder = await Order.findByPk(order.id, {
      include: [
        { model: User, as: 'student', attributes: ['name', 'email'] }
      ]
    });

    // Emit socket event to student
    const io = req.app.get('io');
    io.to(`user-${order.studentId}`).emit('order-status-update', fullOrder);

    res.json(fullOrder);
  } catch (error) {
    console.error('Payment rejection error:', error);
    res.status(500).json({ message: 'Failed to reject payment' });
  }
});

// Update order status
router.patch('/:id/status', authenticate, authorizeRole('canteen_owner'), async (req, res) => {
  try {
    const { status } = req.body;

    const order = await Order.findOne({
      where: { id: req.params.id, canteenId: req.user.canteenId }
    });

    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    // Prevent status change if payment not verified
    if (order.status === 'payment_pending') {
      return res.status(400).json({ message: 'Please verify payment first' });
    }

    await order.update({ status });

    const fullOrder = await Order.findByPk(req.params.id, {
      include: [
        { model: User, as: 'student', attributes: ['name', 'email'] }
      ]
    });

    // Emit socket event to student
    const io = req.app.get('io');
    io.to(`user-${order.studentId}`).emit('order-status-update', fullOrder);

    res.json(fullOrder);
  } catch (error) {
    res.status(500).json({ message: 'Failed to update order' });
  }
});

export default router;