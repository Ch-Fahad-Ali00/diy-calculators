import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import bcrypt from 'bcryptjs';
import fs from 'fs';
import path from 'path';

import User from './models/User.js';
import Calculator from './models/Calculator.js';
import authRoutes from './routes/auth.js';
import calculatorRoutes from './routes/calculators.js';
import articleRoutes from './routes/articles.js';
import adminRoutes from './routes/admin.js';
import contactRoutes from './routes/contact.js';

dotenv.config();

const app = express();

// CORS using CLIENT_URL from .env
app.use(cors({
  origin: process.env.CLIENT_URL ? process.env.CLIENT_URL.split(',') : true,
  credentials: true,
}));

app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/calculators', calculatorRoutes);
app.use('/api/articles', articleRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/contact', contactRoutes);

// Helper: slug generator
const createSlug = (title) =>
  title.toLowerCase().replace(/ /g, '-').replace(/[^\w-]+/g, '');

// Helper: load the 254 calculators from frontend inventory.js (safe for local + cloud)
const loadMasterCategories = () => {
  try {
    const candidatePaths = [
      path.resolve('../frontend/src/data/inventory.js'),
      path.resolve('./src/data/inventory.js'),
      path.resolve('./inventory.js'),
    ];

    let inventoryPath = null;
    for (const p of candidatePaths) {
      if (fs.existsSync(p)) {
        inventoryPath = p;
        break;
      }
    }

    if (!inventoryPath) {
      console.log('ℹ️ inventory.js not available in this environment — skipping auto-seed (using existing MongoDB data).');
      return [];
    }

    const raw = fs.readFileSync(inventoryPath, 'utf8');
    const match = raw.match(/export const masterCategories\s*=\s*(\[[\s\S]*\]);/);
    if (!match) {
      console.warn('⚠️ Could not parse masterCategories from inventory.js');
      return [];
    }
    const categories = eval(`(${match[1]})`);
    return Array.isArray(categories) ? categories : [];
  } catch (err) {
    console.warn('⚠️ Could not load inventory.js:', err.message);
    return [];
  }
};

// Auto-seed the 4 admin roles from .env
const seedAdmins = async () => {
  const seedList = [
    {
      name: process.env.ADMIN_NAME,
      email: process.env.ADMIN_EMAIL,
      password: process.env.ADMIN_PASSWORD,
      role: 'Super Admin',
    },
    {
      name: process.env.ADMINISTRATOR_NAME,
      email: process.env.ADMINISTRATOR_EMAIL,
      password: process.env.ADMINISTRATOR_PASSWORD,
      role: 'Administrator',
    },
    {
      name: process.env.EDITOR_NAME,
      email: process.env.EDITOR_EMAIL,
      password: process.env.EDITOR_PASSWORD,
      role: 'Editor',
    },
    {
      name: process.env.WRITER_NAME,
      email: process.env.WRITER_EMAIL,
      password: process.env.WRITER_PASSWORD,
      role: 'Content Writer',
    },
  ];

  for (const seed of seedList) {
    try {
      if (!seed.name || !seed.email || !seed.password) continue;

      const emailLower = seed.email.toLowerCase().trim();
      let existing = await User.findOne({ email: emailLower });

      if (existing) {
        if (!existing.isActive) {
          existing.isActive = true;
          await existing.save();
          console.log(`🔓 Reactivated ${seed.role} (${emailLower})`);
        }
        continue;
      }

      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash(seed.password, salt);

      await User.create({
        name: seed.name,
        email: emailLower,
        password: hashedPassword,
        role: seed.role,
        isActive: true,
      });
      console.log(`✅ Seeded ${seed.role} (${emailLower})`);
    } catch (err) {
      console.error(`❌ Error seeding ${seed.role}:`, err.message);
    }
  }
};

// Auto-seed all 254 calculators from inventory.js
const seedCalculators = async () => {
  try {
    const categories = loadMasterCategories();
    if (!categories.length) {
      console.log('ℹ️ No master categories found to seed');
      return;
    }

    let inserted = 0;
    for (const category of categories) {
      for (const calc of category.calculators || []) {
        const title = typeof calc === 'string' ? calc : calc.title;
        const slug = createSlug(title);

        const exists = await Calculator.findOne({ slug });
        if (exists) continue;

        await Calculator.create({
          title,
          slug,
          category: category.name,
          description: `Free online ${title} for accurate DIY and home improvement estimates.`,
          formula: 'Standard industry formula applies.',
          example: 'Enter your project measurements above to get an instant breakdown.',
          tips: 'Always add a 10% waste buffer for cuts and repairs.',
          mistakes: 'Mixing metric and imperial units in the same calculation.',
          faqs: [{ q: `Is this ${title} free?`, a: 'Yes, 100% free with no login required.' }],
        });
        inserted++;
      }
    }

    if (inserted > 0) {
      console.log(`✅ Auto-seeded ${inserted} calculators into MongoDB`);
    } else {
      console.log('ℹ️ Calculators already present in MongoDB');
    }
  } catch (err) {
    console.error('❌ Error auto-seeding calculators:', err.message);
  }
};

// Connect to MongoDB then run seeds
mongoose.connect(process.env.MONGO_URI)
  .then(async () => {
    console.log('✅ MongoDB Connected Successfully');
    await seedAdmins();
    await seedCalculators();
  })
  .catch(err => console.error('❌ MongoDB Connection Error:', err));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));