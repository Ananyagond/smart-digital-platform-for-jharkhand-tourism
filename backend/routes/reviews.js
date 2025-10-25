const express = require('express');
const Review = require('../models/Review');
const { protect } = require('../middleware/auth');

const router = express.Router();

// @route   POST /api/reviews
// @desc    Create a new review for a destination
// @access  Private
router.post('/', protect, async (req, res) => {
  try {
    const { destination, rating, comment } = req.body;

    // Validation
    if (!destination || !rating || !comment) {
      return res.status(400).json({
        success: false,
        message: 'Destination, rating, and comment are required'
      });
    }

    if (rating < 1 || rating > 5) {
      return res.status(400).json({
        success: false,
        message: 'Rating must be between 1 and 5'
      });
    }

    // Check if user already reviewed this destination
    const existingReview = await Review.findOne({
      user: req.user._id,
      destination
    });

    if (existingReview) {
      return res.status(400).json({
        success: false,
        message: 'You have already reviewed this destination'
      });
    }

    const review = await Review.create({
      user: req.user._id,
      destination,
      rating,
      comment
    });

    // Populate for response
    await review.populate('user', 'name profileImage');
    await review.populate('destination', 'name location');

    res.status(201).json({
      success: true,
      message: 'Review created successfully',
      data: review
    });
  } catch (error) {
    console.error('Review creation error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to create review',
      error: error.message
    });
  }
});

// @route   GET /api/reviews/destination/:destinationId
// @desc    Get all reviews for a destination
// @access  Public
router.get('/destination/:destinationId', async (req, res) => {
  try {
    const { page = 1, limit = 10 } = req.query;
    const skip = (page - 1) * limit;

    const reviews = await Review.find({ destination: req.params.destinationId })
      .populate('user', 'name profileImage')
      .populate('destination', 'name location')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    const total = await Review.countDocuments({ destination: req.params.destinationId });

    // Calculate average rating
    const avgRating = await Review.aggregate([
      { $match: { destination: req.params.destinationId } },
      {
        $group: {
          _id: null,
          average: { $avg: '$rating' }
        }
      }
    ]);
    const averageRating = avgRating[0]?.average || 0;

    res.json({
      success: true,
      count: reviews.length,
      total,
      averageRating: parseFloat(averageRating.toFixed(1)),
      page: parseInt(page),
      pages: Math.ceil(total / limit),
      data: reviews
    });
  } catch (error) {
    console.error('Destination reviews fetch error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch reviews',
      error: error.message
    });
  }
});

// @route   GET /api/reviews/user/:userId
// @desc    Get all reviews by a user
// @access  Private (only own reviews)
router.get('/user/:userId', protect, async (req, res) => {
  try {
    // Security: Only allow fetching own reviews
    if (req.params.userId.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to view these reviews'
      });
    }

    const reviews = await Review.find({ user: req.params.userId })
      .populate('user', 'name profileImage')
      .populate('destination', 'name location category')
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      count: reviews.length,
      data: reviews
    });
  } catch (error) {
    console.error('User reviews fetch error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch user reviews',
      error: error.message
    });
  }
});

// @route   PUT /api/reviews/:id
// @desc    Update a review
// @access  Private (own review only)
router.put('/:id', protect, async (req, res) => {
  try {
    const { rating, comment } = req.body;

    if (rating && (rating < 1 || rating > 5)) {
      return res.status(400).json({
        success: false,
        message: 'Rating must be between 1 and 5'
      });
    }

    if (comment === undefined && rating === undefined) {
      return res.status(400).json({
        success: false,
        message: 'Provide rating or comment to update'
      });
    }

    const review = await Review.findById(req.params.id);

    if (!review) {
      return res.status(404).json({
        success: false,
        message: 'Review not found'
      });
    }

    // Security: Only owner can update
    if (review.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to update this review'
      });
    }

    const updates = { ...(rating && { rating }), ...(comment !== undefined && { comment }) };
    const updatedReview = await Review.findByIdAndUpdate(
      req.params.id,
      { ...updates, updatedAt: Date.now() },
      { new: true, runValidators: true }
    ).populate('user', 'name').populate('destination', 'name');

    res.json({
      success: true,
      message: 'Review updated successfully',
      data: updatedReview
    });
  } catch (error) {
    console.error('Review update error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to update review',
      error: error.message
    });
  }
});

// @route   DELETE /api/reviews/:id
// @desc    Delete a review
// @access  Private (own review only)
router.delete('/:id', protect, async (req, res) => {
  try {
    const review = await Review.findById(req.params.id);

    if (!review) {
      return res.status(404).json({
        success: false,
        message: 'Review not found'
      });
    }

    // Security: Only owner can delete
    if (review.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to delete this review'
      });
    }

    await Review.findByIdAndDelete(req.params.id);

    res.json({
      success: true,
      message: 'Review deleted successfully'
    });
  } catch (error) {
    console.error('Review delete error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to delete review',
      error: error.message
    });
  }
});

module.exports = router;