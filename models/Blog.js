import mongoose from 'mongoose';

const blogSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Title is required'],
    trim: true
  },
  slug: {
    type: String,
    required: [true, 'Slug is required'],
    unique: true,
    lowercase: true
  },
  content: {
    type: String,
    required: [true, 'Content is required']
  },
  excerpt: {
    type: String,
    required: [true, 'Excerpt is required'],
    maxlength: 200
  },
  author: {
    type: String,
    required: [true, 'Author is required']
  },
  date: {
    type: Date,
    default: Date.now
  },
  readTime: {
    type: String,
    required: true
  },
  category: {
    type: String,
    required: [true, 'Category is required'],
    enum: ['Family Law', 'Corporate Law', 'Real Estate', 'Criminal Law', 'Tax Law', 'Business Law', 'Employment Law', 'Estate Planning']
  },
  tags: [{
    type: String,
    trim: true
  }],
  featured: {
    type: Boolean,
    default: false
  },
  image: {
    type: String,
    default: '📝'
  },
  views: {
    type: Number,
    default: 0
  },
  metaTitle: String,
  metaDescription: String,
  published: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

// Create index for better search performance
blogSchema.index({ title: 'text', content: 'text', tags: 'text' });

export default mongoose.models.Blog || mongoose.model('Blog', blogSchema);