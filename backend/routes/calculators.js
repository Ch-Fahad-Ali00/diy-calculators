import express from 'express';
import Calculator from '../models/Calculator.js';

const router = express.Router();

// @route   GET /api/calculators
// @desc    Get all calculators from MongoDB
router.get('/', async (req, res) => {
  try {
    const calculators = await Calculator.find().sort({ title: 1 });
    res.json(calculators);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// @route   GET /api/calculators/:slug
router.get('/:slug', async (req, res) => {
  try {
    const calculator = await Calculator.findOne({ slug: req.params.slug });
    if (!calculator) return res.status(404).json({ message: 'Calculator not found' });
    res.json(calculator);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;