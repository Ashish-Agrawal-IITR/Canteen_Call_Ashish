import express from 'express';
import { FoodItem } from '../models/index.js';
import { authenticate, authorizeRole } from '../middleware/auth.js';

const router = express.Router();

// Get food items by canteen
router.get('/canteen/:canteenId', async (req, res) => {
  try {
    const foodItems = await FoodItem.findAll({
      where: {
        canteenId: req.params.canteenId,
        isAvailable: true
      },
      order: [['category', 'ASC'], ['name', 'ASC']]
    });

    // Format price to 2 decimal places
    const formattedItems = foodItems.map(item => ({
      ...item.toJSON(),
      price: parseFloat(item.price).toFixed(2)
    }));

    res.json(formattedItems);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch food items' });
  }
});

// Get all food items for a canteen owner
router.get('/owner/items', authenticate, authorizeRole('canteen_owner'), async (req, res) => {
  try {
    const foodItems = await FoodItem.findAll({
      where: { canteenId: req.user.canteenId }
    });
    
    // Format price to 2 decimal places
    const formattedItems = foodItems.map(item => ({
      ...item.toJSON(),
      price: parseFloat(item.price).toFixed(2)
    }));
    
    res.json(formattedItems);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch food items' });
  }
});

// Create food item
router.post('/', authenticate, authorizeRole('canteen_owner'), async (req, res) => {
  try {
    const { name, description, price, image, category, prepTime } = req.body;

    const foodItem = await FoodItem.create({
      name,
      description,
      price: parseFloat(price),
      image,
      category,
      prepTime,
      canteenId: req.user.canteenId
    });

    res.status(201).json({
      ...foodItem.toJSON(),
      price: parseFloat(foodItem.price).toFixed(2)
    });
  } catch (error) {
    console.error('Create food item error:', error);
    res.status(500).json({ message: 'Failed to create food item' });
  }
});

// Update food item
router.put('/:id', authenticate, authorizeRole('canteen_owner'), async (req, res) => {
  try {
    // Format price if it exists in the request body
    const updateData = { ...req.body };
    if (updateData.price) {
      updateData.price = parseFloat(updateData.price);
    }
    
    const [updated] = await FoodItem.update(updateData, {
      where: { id: req.params.id, canteenId: req.user.canteenId }
    });

    if (!updated) {
      return res.status(404).json({ message: 'Food item not found' });
    }

    const foodItem = await FoodItem.findByPk(req.params.id);
    res.json({
      ...foodItem.toJSON(),
      price: parseFloat(foodItem.price).toFixed(2)
    });
  } catch (error) {
    res.status(500).json({ message: 'Failed to update food item' });
  }
});

// Delete food item
router.delete('/:id', authenticate, authorizeRole('canteen_owner'), async (req, res) => {
  try {
    await FoodItem.destroy({
      where: { id: req.params.id, canteenId: req.user.canteenId }
    });

    res.json({ message: 'Food item deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Failed to delete food item' });
  }
});

export default router;