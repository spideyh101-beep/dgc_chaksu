const mongoose = require('mongoose');

const floorSchema = new mongoose.Schema({
  block: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Block',
    required: [true, 'Block reference is required'],
  },
  floorNumber: {
    type: String,
    required: [true, 'Floor number is required'],
    trim: true,
  },
  description: {
    type: String,
    trim: true,
  },
  totalRooms: {
    type: Number,
    default: 0,
  },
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
}, {
  timestamps: true,
});

// Compound index for unique floor per block
floorSchema.index({ block: 1, floorNumber: 1 }, { unique: true });

module.exports = mongoose.model('Floor', floorSchema);
