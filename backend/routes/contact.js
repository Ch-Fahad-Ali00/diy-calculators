import express from 'express';
import Message from '../models/Message.js';

const router = express.Router();

// @route   POST /api/contact
// @desc    Save contact form submission
router.post('/', async (req, res) => {
  try {
    const { name, email, message } = req.body;
    if (!name || !email || !message) {
      return res.status(400).json({ message: 'All fields are required' });
    }
    await Message.create({ name, email, message });
    res.status(201).json({ message: 'Message received' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;