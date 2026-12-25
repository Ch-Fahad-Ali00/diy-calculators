import express from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

// In-memory login attempt tracker
const loginAttempts = new Map();
const MAX_ATTEMPTS = 5;
const LOCK_TIME_MS = 15 * 60 * 1000; // 15 minutes

// @route   POST /api/auth/login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required' });
    }

    const normalizedEmail = email.toLowerCase().trim();
    const attemptData = loginAttempts.get(normalizedEmail);

    if (attemptData && attemptData.lockUntil && attemptData.lockUntil > Date.now()) {
      const minutesLeft = Math.ceil((attemptData.lockUntil - Date.now()) / 60000);
      return res.status(429).json({ 
        message: `Too many failed attempts. Account locked for ${minutesLeft} more minute(s).` 
      });
    }

    const user = await User.findOne({ email: normalizedEmail });
    if (!user || !user.isActive) {
      return res.status(400).json({ message: 'Invalid credentials or inactive account' });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      const current = loginAttempts.get(normalizedEmail) || { count: 0, lockUntil: null };
      current.count += 1;
      if (current.count >= MAX_ATTEMPTS) {
        current.lockUntil = Date.now() + LOCK_TIME_MS;
        current.count = 0;
      }
      loginAttempts.set(normalizedEmail, current);

      const remaining = MAX_ATTEMPTS - current.count;
      if (current.lockUntil) {
        return res.status(429).json({ message: 'Too many failed attempts. Account locked for 15 minutes.' });
      }
      return res.status(400).json({ 
        message: `Invalid credentials. ${remaining} attempt(s) remaining before lockout.` 
      });
    }

    loginAttempts.delete(normalizedEmail);

    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: '1d' }
    );

    res.json({
      token,
      user: { id: user._id, name: user.name, email: user.email, role: user.role }
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// @route   PUT /api/auth/change-password
router.put('/change-password', protect, async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;
    if (!currentPassword || !newPassword) {
      return res.status(400).json({ message: 'Both current and new password are required' });
    }
    if (newPassword.length < 6) {
      return res.status(400).json({ message: 'New password must be at least 6 characters' });
    }

    const user = await User.findById(req.user._id);
    const isMatch = await bcrypt.compare(currentPassword, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: 'Current password is incorrect' });
    }

    const salt = await bcrypt.genSalt(10);
    user.password = await bcrypt.hash(newPassword, salt);
    await user.save();

    res.json({ message: 'Password updated successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// @route   POST /api/auth/reset-password-request
router.post('/reset-password-request', async (req, res) => {
  try {
    const { email, newPassword } = req.body;
    if (!email || !newPassword) {
      return res.status(400).json({ message: 'Email and new password required' });
    }
    if (newPassword.length < 6) {
      return res.status(400).json({ message: 'Password must be at least 6 characters' });
    }
    const user = await User.findOne({ email: email.toLowerCase().trim() });
    if (!user) return res.status(404).json({ message: 'Admin email not found' });

    const salt = await bcrypt.genSalt(10);
    user.password = await bcrypt.hash(newPassword, salt);
    await user.save();

    res.json({ message: 'Password reset successfully. You may now log in.' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;