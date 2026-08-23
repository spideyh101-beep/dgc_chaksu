const mongoose = require('mongoose');
const slugify = require('slugify');

const facilitySchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Facility name is required'],
    trim: true,
  },
  slug: {
    type: String,
    unique: true,
  },
  type: {
    type: String,
    enum: ['laboratory', 'library', 'office', 'seminar_hall', 'classroom', 'cafeteria', 'sports', 'other'],
    required: [true, 'Facility type is required'],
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
  room: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Room',
  },
  department: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Department',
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
  operatingHours: {
    opening: String,
    closing: String,
    days: String,
  },
  capacity: {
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
  source: String,
}, {
  timestamps: true,
});

// Indexes for search
facilitySchema.index({ name: 'text', description: 'text' });
facilitySchema.index({ slug: 1 });
facilitySchema.index({ type: 1 });

// Pre-save middleware to generate slug
facilitySchema.pre('save', function(next) {
  if (this.isModified('name')) {
    this.slug = slugify(this.name, { lower: true, strict: true });
  }
  next();
});

module.exports = mongoose.model('Facility', facilitySchema);
