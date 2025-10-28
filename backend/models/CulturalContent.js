const mongoose = require('mongoose');

const culturalContentSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  type: {
    type: String,
    required: true,
    enum: ['festival', 'art', 'cuisine', 'folklore', 'tradition', 'music', 'dance']
  },
  description: {
    type: String,
    required: true
  },
  content: {
    type: String
  },
  region: {
    type: String,
    trim: true
  },
  languages: {
    type: String,
    default: 'Hindi'
  },
  images: [{
    url: String,
    caption: String
  }],
  videos: [{
    url: String,
    title: String
  }],
  relatedDestinations: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Destination'
  }],
  tags: [String],
  likes: {
    type: Number,
    default: 0
  },
  views: {
    type: Number,
    default: 0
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
  timestamps: true
});

// Indexes
culturalContentSchema.index({ type: 1, region: 1 });
culturalContentSchema.index({ title: 'text', description: 'text' });

module.exports = mongoose.model('CulturalContent', culturalContentSchema);