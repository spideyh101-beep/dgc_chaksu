const mongoose = require('mongoose');

const locationSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Location name is required'],
    trim: true,
  },
  slug: {
    type: String,
    unique: true,
  },
  type: {
    type: String,
    enum: ['room', 'office', 'laboratory', 'facility', 'building', 'other'],
    required: [true, 'Location type is required'],
  },
  block: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Block',
  },
  floor: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Floor',
  },
  room: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Room',
  },
  department: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Department',
  },
  description: {
    type: String,
    trim: true,
  },
  location: {
    latitude: Number,
    longitude: Number,
  },
  images: [{
    url: String,
    caption: String,
    isPrimary: {
      type: Boolean,
      default: false,
    },
  }],
  status: {
    type: String,
    enum: ['active', 'inactive'],
    default: 'active',
  },
  verificationStatus: {
    type: String,
    enum: ['PENDING', 'VERIFIED', 'REJECTED'],
    default: 'PENDING',
  },
  verifiedAt: Date,
  verifiedBy: String,
  source: String,
}, {
  timestamps: true,
});

// Indexes for search optimization
locationSchema.index({ name: 'text', description: 'text' });
locationSchema.index({ slug: 1 });
locationSchema.index({ type: 1 });
locationSchema.index({ block: 1, floor: 1 });

module.exports = mongoose.model('Location', locationSchema);
