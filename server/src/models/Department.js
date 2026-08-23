const mongoose = require('mongoose');
const slugify = require('slugify');

const departmentSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Department name is required'],
    trim: true,
    unique: true,
  },
  slug: {
    type: String,
    unique: true,
  },
  code: {
    type: String,
    trim: true,
    unique: true,
  },
  description: {
    type: String,
    trim: true,
  },
  block: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Block',
  },
  floor: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Floor',
  },
  officeRoom: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Room',
  },
  location: {
    latitude: Number,
    longitude: Number,
  },
  establishedYear: {
    type: Number,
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

// Indexes for search
departmentSchema.index({ name: 'text', description: 'text', code: 'text' });
departmentSchema.index({ slug: 1 });

// Pre-save middleware to generate slug
departmentSchema.pre('save', function(next) {
  if (this.isModified('name')) {
    this.slug = slugify(this.name, { lower: true, strict: true });
  }
  next();
});

module.exports = mongoose.model('Department', departmentSchema);
