const mongoose = require('mongoose');

const facultySchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Faculty name is required'],
    trim: true,
  },
  designation: {
    type: String,
    required: [true, 'Designation is required'],
    trim: true,
  },
  department: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Department',
    required: [true, 'Department reference is required'],
  },
  qualification: {
    type: String,
    trim: true,
  },
  experience: {
    type: String,
    trim: true,
  },
  officeRoom: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Room',
  },
  email: {
    type: String,
    trim: true,
    lowercase: true,
  },
  profileImage: {
    type: String,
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
  source: String,
}, {
  timestamps: true,
});

// Indexes for search
facultySchema.index({ name: 'text', designation: 'text' });
facultySchema.index({ department: 1 });

module.exports = mongoose.model('Faculty', facultySchema);
