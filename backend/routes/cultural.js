const express = require('express');
const CulturalContent = require('../models/CulturalContent');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

// @route   GET /api/cultural
// @desc    Get all cultural contents (with filters and search)
// @access  Public
router.get('/', async (req, res) => {
  try {
    const { type, region, search, page = 1, limit = 10 } = req.query;
    const skip = (page - 1) * limit;

    // Build query
    let query = { isActive: true };  // Assume soft delete flag; add if needed

    if (type) query.type = type;
    if (region) query.region = { $regex: region, $options: 'i' };

    // Text search using index
    if (search) {
      query.$text = { $search: search };
    }

    const contents = await CulturalContent.find(query)
      .populate('relatedDestinations', 'name location')  // Populate destinations
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    const total = await CulturalContent.countDocuments(query);

    res.json({
      success: true,
      count: contents.length,
      total,
      page: parseInt(page),
      pages: Math.ceil(total / limit),
      data: contents
    });
  } catch (error) {
    console.error('Cultural contents fetch error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch cultural contents',
      error: error.message
    });
  }
});

// @route   GET /api/cultural/:id
// @desc    Get single cultural content by ID
// @access  Public
router.get('/:id', async (req, res) => {
  try {
    let content = await CulturalContent.findById(req.params.id)
      .populate('relatedDestinations', 'name location description images');

    if (!content) {
      return res.status(404).json({
        success: false,
        message: 'Cultural content not found'
      });
    }

    // Increment views
    content.views += 1;
    await content.save();

    res.json({
      success: true,
      data: content
    });
  } catch (error) {
    console.error('Single cultural content fetch error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch cultural content',
      error: error.message
    });
  }
});

// @route   POST /api/cultural
// @desc    Create new cultural content
// @access  Private (Admin only)
router.post('/', protect, authorize('admin'), async (req, res) => {
  try {
    const { title, type, description, content, region, language, images, videos, relatedDestinations, tags } = req.body;

    // Basic validation
    if (!title || !type || !description) {
      return res.status(400).json({
        success: false,
        message: 'Title, type, and description are required'
      });
    }

    const culturalContent = await CulturalContent.create({
      ...req.body,
      createdBy: req.user._id  // Track creator (add field to schema if needed)
    });

    await culturalContent.populate('relatedDestinations', 'name location');

    res.status(201).json({
      success: true,
      message: 'Cultural content created successfully',
      data: culturalContent
    });
  } catch (error) {
    console.error('Cultural content creation error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to create cultural content',
      error: error.message
    });
  }
});

// @route   PUT /api/cultural/:id
// @desc    Update cultural content
// @access  Private (Admin only)
router.put('/:id', protect, authorize('admin'), async (req, res) => {
  try {
    const content = await CulturalContent.findById(req.params.id);

    if (!content) {
      return res.status(404).json({
        success: false,
        message: 'Cultural content not found'
      });
    }

    // Optional: Check if creator or admin
    // if (content.createdBy.toString() !== req.user._id.toString()) { ... }

    const updates = req.body;
    updates.updatedAt = Date.now();

    const updatedContent = await CulturalContent.findByIdAndUpdate(
      req.params.id,
      updates,
      { new: true, runValidators: true }
    ).populate('relatedDestinations', 'name location');

    res.json({
      success: true,
      message: 'Cultural content updated successfully',
      data: updatedContent
    });
  } catch (error) {
    console.error('Cultural content update error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to update cultural content',
      error: error.message
    });
  }
});

// @route   DELETE /api/cultural/:id
// @desc    Delete cultural content (soft delete)
// @access  Private (Admin only)
router.delete('/:id', protect, authorize('admin'), async (req, res) => {
  try {
    const content = await CulturalContent.findById(req.params.id);

    if (!content) {
      return res.status(404).json({
        success: false,
        message: 'Cultural content not found'
      });
    }

    // Soft delete: Set isActive=false (add to schema if needed)
    content.isActive = false;
    await content.save();

    res.json({
      success: true,
      message: 'Cultural content deleted successfully'
    });
  } catch (error) {
    console.error('Cultural content delete error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to delete cultural content',
      error: error.message
    });
  }
});

// @route   PATCH /api/cultural/:id/like
// @desc    Like/unlike cultural content
// @access  Private
router.patch('/:id/like', protect, async (req, res) => {
  try {
    const content = await CulturalContent.findById(req.params.id);

    if (!content) {
      return res.status(404).json({
        success: false,
        message: 'Cultural content not found'
      });
    }

    // Toggle like (simple count; for real likes, use a Likes model with user refs)
    content.likes += 1;  // Or check if user already liked and decrement
    await content.save();

    res.json({
      success: true,
      message: 'Like updated',
      likes: content.likes
    });
  } catch (error) {
    console.error('Like update error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to update like',
      error: error.message
    });
  }
});

module.exports = router;