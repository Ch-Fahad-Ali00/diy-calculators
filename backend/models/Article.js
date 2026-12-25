import mongoose from 'mongoose';

const ArticleSchema = new mongoose.Schema({
  title: { type: String, required: true },
  slug: { type: String, required: true, unique: true },
  category: { type: String, required: true },
  date: { 
    type: String, 
    default: () => new Date().toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' }) 
  },
  readTime: { type: String, default: '5 min' },
  image: { type: String, required: true },
  content: { type: String, required: true },
  status: { type: String, enum: ['Draft', 'Review', 'Published'], default: 'Draft' },
  author: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
}, { timestamps: true });

// 3rd argument forces exact collection name 'article'
export default mongoose.model('Article', ArticleSchema, 'article');