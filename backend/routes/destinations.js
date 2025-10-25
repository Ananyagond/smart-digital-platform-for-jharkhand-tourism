const express = require('express');
const Destination = require('../models/Destination');
const Review = require('../models/Review');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

// @route   GET /api/destinations
// @desc    Get all destinations with filters
// @access  Public
router.get('/', async (req, res) => {
  try {
    const { category, location, minRating, sortBy, search } = req.query;

    // Build query
    let query = { isActive: true };

    if (category) {
      query.category = category;
    }

    if (location) {
      query.location = { $regex: location, $options: 'i' };
    }

    if (search) {
      query.$text = { $search: search };
    }

    // Get destinations
    let destinations = await Destination.find(query);

    // Calculate average ratings
    for (let dest of destinations) {
      const reviews = await Review.find({ destination: dest._id });
      const avgRating = reviews.length > 0
        ? reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length
        : 0;
      
      dest._doc.avg_rating = avgRating;
      dest._doc.review_count = reviews.length;
    }

    // Filter by minRating if specified
    if (minRating) {
      destinations = destinations.filter(d => d._doc.avg_rating >= parseFloat(minRating));
    }

    // Sorting
    if (sortBy === 'rating') {
      destinations.sort((a, b) => b._doc.avg_rating - a._doc.avg_rating);
    } else if (sortBy === 'name') {
      destinations.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortBy === 'eco_score') {
      destinations.sort((a, b) => b.ecoScore - a.ecoScore);
    }

    res.json({
      success: true,
      count: destinations.length,
      destinations
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch destinations',
      error: error.message
    });
  }
});

// @route   GET /api/destinations/:id
// @desc    Get single destination
// @access  Public
router.get('/:id', async (req, res) => {
  try {
    const destination = await Destination.findById(req.params.id);

    if (!destination) {
      return res.status(404).json({
        success: false,
        message: 'Destination not found'
      });
    }

    // Get reviews
    const reviews = await Review.find({ destination: req.params.id })
      .populate('user', 'name profileImage')
      .sort({ createdAt: -1 });

    // Calculate average rating
    const avgRating = reviews.length > 0
      ? reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length
      : 0;

    // Get nearby destinations (simplified - same category)
    const nearbyDestinations = await Destination.find({
      category: destination.category,
      _id: { $ne: destination._id },
      isActive: true
    }).limit(5);

    res.json({
      success: true,
      destination: {
        ...destination._doc,
        avg_rating: avgRating,
        review_count: reviews.length,
        reviews: reviews.map(r => ({
          id: r._id,
          rating: r.rating,
          comment: r.comment,
          user_name: r.user.name,
          profile_image: r.user.profileImage,
          created_at: r.createdAt
        })),
        nearby_destinations: nearbyDestinations
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch destination',
      error: error.message
    });
  }
});

// @route   POST /api/destinations
// @desc    Create new destination
// @access  Private (Admin only)
router.post('/', protect, authorize('admin'), async (req, res) => {
  try {
    const destination = await Destination.create(req.body);

    res.status(201).json({
      success: true,
      message: 'Destination created successfully',
      destination
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to create destination',
      error: error.message
    });
  }
});

// @route   PUT /api/destinations/:id
// @desc    Update destination
// @access  Private (Admin only)
router.put('/:id', protect, authorize('admin'), async (req, res) => {
  try {
    const destination = await Destination.findByIdAndUpdate(
      req.params.id,
      { ...req.body, updatedAt: Date.now() },
      { new: true, runValidators: true }
    );

    if (!destination) {
      return res.status(404).json({
        success: false,
        message: 'Destination not found'
      });
    }

    res.json({
      success: true,
      message: 'Destination updated successfully',
      destination
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to update destination',
      error: error.message
    });
  }
});

// @route   DELETE /api/destinations/:id
// @desc    Delete destination (soft delete)
// @access  Private (Admin only)
router.delete('/:id', protect, authorize('admin'), async (req, res) => {
  try {
    const destination = await Destination.findByIdAndUpdate(
      req.params.id,
      { isActive: false },
      { new: true }
    );

    if (!destination) {
      return res.status(404).json({
        success: false,
        message: 'Destination not found'
      });
    }

    res.json({
      success: true,
      message: 'Destination deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to delete destination',
      error: error.message
    });
  }
});

module.exports = router;