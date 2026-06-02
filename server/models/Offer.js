const mongoose = require('mongoose');

const offerSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Offer title is required'],
    trim: true,
  },
  description: {
    type: String,
  },
  discountPercent: {
    type: Number,
    required: [true, 'Discount percentage is required'],
    min: 1,
    max: 100,
  },
  image: {
    type: String,
  },
  type: {
    type: String,
    required: true,
    enum: ['current', 'upcoming', 'festival', 'seasonal'],
  },
  startDate: {
    type: Date,
    required: true,
  },
  endDate: {
    type: Date,
    required: true,
  },
  isActive: {
    type: Boolean,
    default: true,
  },
  applicableProducts: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Product',
  }],
  applicableCollections: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Collection',
  }],
  promoCode: {
    type: String,
    uppercase: true,
    trim: true,
  },
}, {
  timestamps: true,
});

offerSchema.index({ type: 1, isActive: 1 });
offerSchema.index({ startDate: 1, endDate: 1 });

module.exports = mongoose.model('Offer', offerSchema);
