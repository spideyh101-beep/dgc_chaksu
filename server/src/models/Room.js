const mongoose = require('mongoose');

const roomSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Room name is required'],
    trim: true,
  },
  roomNumber: {
    type: String,
    trim: true,
  },
  block: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Block',
    required: [true, 'Block reference is required'],
  },
  floor: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Floor',
    required: [true, 'Floor reference is required'],
  },
  type: {
    type: String,
    enum: ['classroom', 'laboratory', 'office', 'seminar_hall', 'library', 'other'],
    default: 'other',
  },
  department: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Department',
  },
  description: {
    type: String,
    trim: true,
  },
  capacity: {
    type: Number,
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
roomSchema.index({ name: 'text', description: 'text', roomNumber: 'text' });
roomSchema.index({ block: 1, floor: 1 });
roomSchema.index({ type: 1 });
roomSchema.index({ department: 1 });

module.exports = mongoose.model('Room', roomSchema);
