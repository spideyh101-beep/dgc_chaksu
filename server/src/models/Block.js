const mongoose = require('mongoose');
const slugify = require('slugify');

const blockSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Block name is required'],
    trim: true,
    unique: true,
  },
  slug: {
    type: String,
    unique: true,
  },
  description: {
    type: String,
    trim: true,
  },
  location: {
    latitude: Number,
    longitude: Number,
  },
  totalFloors: {
    type: Number,
    default: 0,
  },
  status: {
    type: String,
    enum: ['active', 'inactive', 'under_construction'],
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

// Index for search optimization
blockSchema.index({ name: 'text', description: 'text' });
blockSchema.index({ slug: 1 });

// Pre-save middleware to generate slug
blockSchema.pre('save', function(next) {
  if (this.isModified('name')) {
    this.slug = slugify(this.name, { lower: true, strict: true });
  }
  next();
});

module.exports = mongoose.model('Block', blockSchema);
