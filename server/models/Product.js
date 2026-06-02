const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Product name is required'],
    trim: true,
  },
  slug: {
    type: String,
    unique: true,
    lowercase: true,
  },
  description: {
    type: String,
    required: [true, 'Product description is required'],
  },
  shortDescription: {
    type: String,
    maxlength: 200,
  },
  price: {
    type: Number,
    required: [true, 'Product price is required'],
    min: 0,
  },
  discountPrice: {
    type: Number,
    min: 0,
  },
  images: [{
    type: String, // Cloudinary URLs
  }],
  category: {
    type: String,
    required: [true, 'Category is required'],
    enum: ['men', 'women', 'kids'],
  },
  style: {
    type: String,
    required: [true, 'Style is required'],
    enum: ['traditional', 'casual', 'party', 'seasonal'],
  },
  sizes: [{
    type: String,
    enum: ['XS', 'S', 'M', 'L', 'XL', 'XXL', '3XL'],
  }],
  colors: [{
    name: String,
    hex: String,
  }],
  stock: {
    type: Number,
    required: true,
    min: 0,
    default: 0,
  },
  isFeatured: {
    type: Boolean,
    default: false,
  },
  isTrending: {
    type: Boolean,
    default: false,
  },
  collection: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Collection',
  },
  ratings: [{
    name: { type: String, required: true },
    rating: { type: Number, required: true, min: 1, max: 5 },
    review: { type: String },
    date: { type: Date, default: Date.now },
  }],
  avgRating: {
    type: Number,
    default: 0,
  },
}, {
  timestamps: true,
});

// Auto-generate slug from name
productSchema.pre('save', function (next) {
  if (this.isModified('name')) {
    this.slug = this.name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');
  }
  // Calculate average rating
  if (this.ratings && this.ratings.length > 0) {
    const sum = this.ratings.reduce((acc, r) => acc + r.rating, 0);
    this.avgRating = Math.round((sum / this.ratings.length) * 10) / 10;
  }
  next();
});

// Index for search
productSchema.index({ name: 'text', description: 'text', shortDescription: 'text' });
productSchema.index({ category: 1, style: 1 });
productSchema.index({ slug: 1 });

module.exports = mongoose.model('Product', productSchema);
