import express from 'express';
import { Canteen } from '../models/index.js';
import { authenticate, authorizeRole } from '../middleware/auth.js';

const router = express.Router();

// Get all active canteens
router.get('/', async (req, res) => {
  try {
    const canteens = await Canteen.findAll({
      where: { isActive: true },
      order: [['name', 'ASC']]
    });
    res.json(canteens);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch canteens' });
  }
});

// Get single canteen
router.get('/:id', async (req, res) => {
  try {
    const canteen = await Canteen.findByPk(req.params.id);
    if (!canteen) {
      return res.status(404).json({ message: 'Canteen not found' });
    }
    res.json(canteen);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch canteen' });
  }
});

// Create canteen (Admin only)
router.post('/', authenticate, authorizeRole('admin'), async (req, res) => {
  try {
    const { name, location, description, image, openTime, closeTime } = req.body;

    const canteen = await Canteen.create({
      name,
      location,
      description,
      image,
      openTime,
      closeTime
    });

    res.status(201).json(canteen);
  } catch (error) {
    console.error('Create canteen error:', error);
    res.status(500).json({ message: 'Failed to create canteen' });
  }
});

// Update canteen (Admin only)
router.put('/:id', authenticate, authorizeRole('admin'), async (req, res) => {
  try {
    const [updated] = await Canteen.update(req.body, {
      where: { id: req.params.id }
    });

    if (!updated) {
      return res.status(404).json({ message: 'Canteen not found' });
    }

    const canteen = await Canteen.findByPk(req.params.id);
    res.json(canteen);
  } catch (error) {
    res.status(500).json({ message: 'Failed to update canteen' });
  }
});

// Delete canteen (Admin only)
router.delete('/:id', authenticate, authorizeRole('admin'), async (req, res) => {
  try {
    await Canteen.destroy({ where: { id: req.params.id } });
    res.json({ message: 'Canteen deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Failed to delete canteen' });
  }
});

export default router;