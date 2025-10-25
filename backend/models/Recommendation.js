const mongoose = require('mongoose');

const recommendationSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: function() { return this.type === 'personalized'; }  // Required only for personalized
  },
  destination: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Destination',
    required: true
  },
  type: {
    type: String,
    enum: ['personalized', 'curated'],
    required: true
  },
  relevanceScore: {
    type: Number,
    min: 0,
    max: 10,
    default: 0
  },
  reasons: [{
    type: String,
    trim: true
  }],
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
  timestamps: true
});

// Indexes for efficient queries
recommendationSchema.index({ user: 1, type: 1, createdAt: -1 });
recommendationSchema.index({ destination: 1, isActive: 1 });
recommendationSchema.index({ type: 'text', reasons: 'text' });  // For search on reasons

module.exports = mongoose.model('Recommendation', recommendationSchema);