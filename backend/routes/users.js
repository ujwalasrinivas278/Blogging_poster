const express = require('express');
const Post = require('../models/Post');
const Comment = require('../models/Comment');
const auth = require('../middleware/auth');
const router = express.Router();

// @route   GET /api/users/me
// @desc    Get current user profile
// @access  Private
router.get('/me', auth, async (req, res) => {
  try {
    const user = req.user;
    res.json({
      id: user._id,
      username: user.username,
      email: user.email,
      role: user.role,
      bio: user.bio,
      avatar: user.avatar,
      createdAt: user.createdAt
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET /api/users/:id/stats
// @desc    Get user statistics (posts, comments, views, likes)
// @access  Public
router.get('/:id/stats', async (req, res) => {
  try {
    const userId = req.params.id;

    const totalPosts = await Post.countDocuments({ author: userId, status: 'published' });
    const totalDrafts = await Post.countDocuments({ author: userId, status: 'draft' });
    const totalComments = await Comment.countDocuments({ author: userId });
    
    const posts = await Post.find({ author: userId, status: 'published' });
    const totalViews = posts.reduce((sum, post) => sum + post.views, 0);
    const totalLikes = posts.reduce((sum, post) => sum + post.likes, 0);

    res.json({
      totalPosts,
      totalDrafts,
      totalComments,
      totalViews,
      totalLikes
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET /api/users/:id/posts
// @desc    Get all posts by a user
// @access  Public
router.get('/:id/posts', async (req, res) => {
  try {
    const { status = 'published' } = req.query;
    const sortField = status === 'published' ? 'publishedAt' : 'lastSaved';
    const posts = await Post.find({ author: req.params.id, status })
      .populate('author', 'username email avatar')
      .sort({ [sortField]: -1 });

    res.json(posts);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;

