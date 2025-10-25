const express = require('express');
const Recommendation = require('../models/Recommendation');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

// @route   GET /api/recommendations
// @desc    Get all recommendations with filters
// @access  Public (or Private for personalized)
router.get('/', protect, async (req, res) => {
  try {
    const { type, userId, minScore, sortBy, search } = req.query;

    // Build query
    let query = { isActive: true };

    if (type) {
      query.type = type;
    }

    if (userId) {
      query.user = userId;
    }

    if (search) {
      query.$text = { $search: search };
    }

    // Get recommendations
    let recommendations = await Recommendation.find(query)
      .populate('user', 'name email')
      .populate('destination', 'name location category ecoScore');

    // Calculate average relevance scores (if multiple for same destination)
    for (let rec of recommendations) {
      const userRecs = recommendations.filter(r => r.destination._id.toString() === rec.destination._id.toString());
      const avgScore = userRecs.length > 0
        ? userRecs.reduce((sum, r) => sum + r.relevanceScore, 0) / userRecs.length
        : 0;
      
      rec._doc.avg_relevance_score = avgScore;
      rec._doc.rec_count = userRecs.length;
    }

    // Filter by minScore if specified
    if (minScore) {
      recommendations = recommendations.filter(r => r._doc.avg_relevance_score >= parseFloat(minScore));
    }

    // Sorting
    if (sortBy === 'score') {
      recommendations.sort((a, b) => b._doc.avg_relevance_score - a._doc.avg_relevance_score);
    } else if (sortBy === 'name') {
      recommendations.sort((a, b) => a.destination.name.localeCompare(b.destination.name));
    } else if (sortBy === 'date') {
      recommendations.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    }

    res.json({
      success: true,
      count: recommendations.length,
      recommendations
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch recommendations',
      error: error.message
    });
  }
});

// @route   GET /api/recommendations/:id
// @desc    Get single recommendation
// @access  Public
router.get('/:id', async (req, res) => {
  try {
    const recommendation = await Recommendation.findById(req.params.id)
      .populate('user', 'name email')
      .populate('destination', 'name location category description ecoScore images');

    if (!recommendation) {
      return res.status(404).json({
        success: false,
        message: 'Recommendation not found'
      });
    }

    // Get related recommendations (same user or type)
    const relatedRecommendations = await Recommendation.find({
      type: recommendation.type,
      user: recommendation.user?._id || { $exists: false },
      _id: { $ne: recommendation._id },
      isActive: true
    }).populate('destination', 'name location').limit(5);

    res.json({
      success: true,
      recommendation: {
        ...recommendation._doc,
        related_recommendations: relatedRecommendations
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch recommendation',
      error: error.message
    });
  }
});

// @route   POST /api/recommendations
// @desc    Create new recommendation
// @access  Private (Admin for curated; User for personalized)
router.post('/', protect, async (req, res) => {
  try {
    const { destination, type, relevanceScore, reasons } = req.body;

    // Validation
    if (!destination || !type) {
      return res.status(400).json({
        success: false,
        message: 'Destination and type are required'
      });
    }

    if (type === 'personalized' && req.user.role !== 'tourist') {
      return res.status(403).json({
        success: false,
        message: 'Personalized recommendations are for tourists only'
      });
    }

    const recommendation = await Recommendation.create({
      ...req.body,
      user: type === 'personalized' ? req.user._id : undefined,
      relevanceScore: relevanceScore || 5  // Default score
    });

    await recommendation.populate('user', 'name').populate('destination', 'name location');

    res.status(201).json({
      success: true,
      message: 'Recommendation created successfully',
      recommendation
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to create recommendation',
      error: error.message
    });
  }
});

// @route   PUT /api/recommendations/:id
// @desc    Update recommendation
// @access  Private (Admin or owner)
router.put('/:id', protect, async (req, res) => {
  try {
    const recommendation = await Recommendation.findById(req.params.id);

    if (!recommendation) {
      return res.status(404).json({
        success: false,
        message: 'Recommendation not found'
      });
    }

    // Security: Owner or admin
    if (recommendation.user && recommendation.user.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to update this recommendation'
      });
    }

    const updatedRecommendation = await Recommendation.findByIdAndUpdate(
      req.params.id,
      { ...req.body, updatedAt: Date.now() },
      { new: true, runValidators: true }
    ).populate('user', 'name').populate('destination', 'name location');

    res.json({
      success: true,
      message: 'Recommendation updated successfully',
      recommendation: updatedRecommendation
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to update recommendation',
      error: error.message
    });
  }
});

// @route   DELETE /api/recommendations/:id
// @desc    Delete recommendation (soft delete)
// @access  Private (Admin or owner)
router.delete('/:id', protect, async (req, res) => {
  try {
    const recommendation = await Recommendation.findById(req.params.id);

    if (!recommendation) {
      return res.status(404).json({
        success: false,
        message: 'Recommendation not found'
      });
    }

    // Security: Owner or admin
    if (recommendation.user && recommendation.user.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to delete this recommendation'
      });
    }

    const deletedRecommendation = await Recommendation.findByIdAndUpdate(
      req.params.id,
      { isActive: false },
      { new: true }
    );

    res.json({
      success: true,
      message: 'Recommendation deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to delete recommendation',
      error: error.message
    });
  }
});

module.exports = router;