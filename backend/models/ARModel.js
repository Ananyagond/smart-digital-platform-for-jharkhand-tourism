const mongoose = require('mongoose');

const arModelSchema = new mongoose.Schema({
  destination: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Destination',
    required: true
  },
  modelName: {
    type: String,
    required: true
  },
  modelUrl: {
    type: String,
    required: true
  },
  thumbnailUrl: String,
  modelType: {
    type: String,
    enum: ['gltf', 'glb', 'obj'],
    default: 'glb'
  },
  description: String,
  markers: [{
    name: String,
    position: {
      x: Number,
      y: Number,
      z: Number
    },
    info: String
  }],
  isActive: {
    type: Boolean,
    default: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

arModelSchema.index({ destination: 1 });

module.exports = mongoose.model('ARModel', arModelSchema);