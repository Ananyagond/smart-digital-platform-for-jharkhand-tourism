const mongoose = require('mongoose');

const destinationSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please provide destination name'],
    trim: true
  },
  category: {
    type: String,
    required: true,
    enum: ['eco-tourism', 'cultural', 'adventure', 'wildlife', 'waterfall', 'heritage']
  },
  location: {
    type: String,
    required: true,
    trim: true
  },
  coordinates: {
    latitude: { type: Number },
    longitude: { type: Number }
  },
  description: {
    type: String,
    required: true
  },
  entryFee: {
    type: Number,
    default: 0
  },
  bestTime: {
    type: String,
    default: 'All year'
  },
  ecoScore: {
    type: Number,
    min: 0,
    max: 10,
    default: 0
  },
  images: [{
    url: String,
    caption: String,
    isPrimary: { type: Boolean, default: false }
  }],
  facilities: [String],
  activities: [String],
  isActive: {
    type: Boolean,
    default: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Indexes
destinationSchema.index({ category: 1, isActive: 1 });
destinationSchema.index({ location: 1 });
destinationSchema.index({ name: 'text', description: 'text', location: 'text' });

// Virtual for reviews
destinationSchema.virtual('reviews', {
  ref: 'Review',
  localField: '_id',
  foreignField: 'destination'
});

module.exports = mongoose.model('Destination', destinationSchema);