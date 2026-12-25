import mongoose from 'mongoose';

const CalculatorSchema = new mongoose.Schema({
  title: { type: String, required: true },
  slug: { type: String, required: true, unique: true },
  category: { type: String, required: true },
  description: String,
  formula: String,
  example: String,
  tips: String,
  mistakes: String,
  inputs: Array,
  advancedInputs: Array,
  faqs: [{ q: String, a: String }],
}, { timestamps: true });

export default mongoose.model('Calculator', CalculatorSchema, 'calculators');