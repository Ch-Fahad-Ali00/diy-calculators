import express from 'express';
import bcrypt from 'bcryptjs';
import User from '../models/User.js';
import Article from '../models/Article.js';
import Calculator from '../models/Calculator.js';
import Setting from '../models/Setting.js';
import { protect, authorize } from '../middleware/authMiddleware.js';

const router = express.Router();
router.use(protect);

// =========================================================================
// 1. ADMIN USERS MANAGEMENT
// =========================================================================
router.get('/users', authorize('Super Admin'), async (req, res) => {
  const users = await User.find().select('-password');
  res.json(users);
});

router.post('/users', authorize('Super Admin'), async (req, res) => {
  try {
    const { name, email, password, role } = req.body;
    const normalizedEmail = email.toLowerCase().trim();
    if (await User.findOne({ email: normalizedEmail })) {
      return res.status(400).json({ message: 'Email already exists' });
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await User.create({ name, email: normalizedEmail, password: hashedPassword, role });
    res.status(201).json({ id: user._id, name: user.name, email: user.email, role: user.role, isActive: user.isActive });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.patch('/users/:id/status', authorize('Super Admin'), async (req, res) => {
  try {
    const targetId = req.params.id;
    const newStatus = req.body.isActive;

    if (targetId === req.user._id.toString() && newStatus === false) {
      return res.status(400).json({ message: 'You cannot deactivate your own account' });
    }
    if (newStatus === false) {
      const target = await User.findById(targetId);
      if (target && target.role === 'Super Admin') {
        const activeSuperAdmins = await User.countDocuments({ role: 'Super Admin', isActive: true });
        if (activeSuperAdmins <= 1) {
          return res.status(400).json({ message: 'Cannot deactivate the last active Super Admin' });
        }
      }
    }

    const user = await User.findByIdAndUpdate(targetId, { isActive: newStatus }, { new: true }).select('-password');
    res.json(user);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.patch('/users/:id/password', authorize('Super Admin'), async (req, res) => {
  try {
    const { newPassword } = req.body;
    if (!newPassword || newPassword.length < 6) {
      return res.status(400).json({ message: 'Password must be at least 6 characters' });
    }
    const hashedPassword = await bcrypt.hash(newPassword, 10);
    await User.findByIdAndUpdate(req.params.id, { password: hashedPassword });
    res.json({ message: 'Admin password reset successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// =========================================================================
// 2. ARTICLES MANAGEMENT
// =========================================================================
router.get('/articles', async (req, res) => {
  const articles = await Article.find().sort({ createdAt: -1 });
  res.json(articles);
});

router.post('/articles', authorize('Super Admin', 'Administrator', 'Editor', 'Content Writer'), async (req, res) => {
  try {
    const { title, category, image, content, status } = req.body;
    const slug = title.toLowerCase().replace(/ /g, '-').replace(/[^\w-]+/g, '');
    let finalStatus = status || 'Draft';
    if (req.user.role === 'Content Writer' && finalStatus === 'Published') {
      finalStatus = 'Review';
    }
    const article = await Article.create({
      title, slug, category, image, content,
      status: finalStatus,
      author: req.user._id
    });
    res.status(201).json(article);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.put('/articles/:id', authorize('Super Admin', 'Administrator', 'Editor', 'Content Writer'), async (req, res) => {
  try {
    const article = await Article.findById(req.params.id);
    if (!article) return res.status(404).json({ message: 'Article not found' });
    if (req.user.role === 'Content Writer') {
      if (article.author?.toString() !== req.user._id.toString()) {
        return res.status(403).json({ message: 'Content Writers can only edit their own articles' });
      }
      if (req.body.status === 'Published') req.body.status = 'Review';
    }
    const updated = await Article.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.delete('/articles/:id', authorize('Super Admin', 'Administrator', 'Editor'), async (req, res) => {
  try {
    await Article.findByIdAndDelete(req.params.id);
    res.json({ message: 'Article deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// =========================================================================
// 3. CALCULATORS MANAGEMENT
// =========================================================================
router.get('/calculators', authorize('Super Admin', 'Administrator', 'Editor'), async (req, res) => {
  try {
    const calculators = await Calculator.find().sort({ title: 1 });
    res.json(calculators);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.post('/calculators', authorize('Super Admin', 'Administrator'), async (req, res) => {
  try {
    const { title, category, description, formula, example, tips, mistakes } = req.body;
    const slug = title.toLowerCase().replace(/ /g, '-').replace(/[^\w-]+/g, '');
    const existing = await Calculator.findOne({ slug });
    if (existing) return res.status(400).json({ message: 'Calculator with this title already exists' });

    const calc = await Calculator.create({
      title, slug, category, description, formula, example, tips, mistakes, faqs: []
    });
    res.status(201).json(calc);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.put('/calculators/:id', authorize('Super Admin', 'Administrator', 'Editor'), async (req, res) => {
  try {
    let updateData = { ...req.body };
    if (req.user.role === 'Editor') {
      delete updateData.formula;
      delete updateData.inputs;
      delete updateData.advancedInputs;
    }
    const calc = await Calculator.findByIdAndUpdate(req.params.id, updateData, { new: true });
    res.json(calc);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.delete('/calculators/:id', authorize('Super Admin', 'Administrator'), async (req, res) => {
  try {
    await Calculator.findByIdAndDelete(req.params.id);
    res.json({ message: 'Calculator deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// =========================================================================
// 4. SEO & ADSENSE SETTINGS
// =========================================================================
router.get('/settings', async (req, res) => {
  let setting = await Setting.findOne();
  if (!setting) setting = await Setting.create({});
  res.json(setting);
});

router.put('/settings', authorize('Super Admin', 'Administrator'), async (req, res) => {
  try {
    let setting = await Setting.findOne();
    if (!setting) setting = new Setting({});
    setting.siteTitle = req.body.siteTitle ?? setting.siteTitle;
    setting.siteDescription = req.body.siteDescription ?? setting.siteDescription;
    setting.adsensePublisherId = req.body.adsensePublisherId ?? setting.adsensePublisherId;
    setting.adsenseEnabled = req.body.adsenseEnabled ?? setting.adsenseEnabled;
    setting.updatedBy = req.user._id;
    await setting.save();
    res.json(setting);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;