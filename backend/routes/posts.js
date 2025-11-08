const express = require('express');
const { body, validationResult, query } = require('express-validator');
const Post = require('../models/Post');
const Comment = require('../models/Comment');
const auth = require('../middleware/auth');
const { sanitizeInput } = require('../middleware/sanitize');
const slugify = require('slugify');
const router = express.Router();

// @route   GET /api/posts
// @desc    Get all published posts (with optional tag filter)
// @access  Public
router.get('/', [
  query('tag').optional().trim(),
  query('author').optional().trim(),
  query('page').optional().isInt({ min: 1 }),
  query('limit').optional().isInt({ min: 1, max: 50 })
], async (req, res) => {
  try {
    const { tag, author, page = 1, limit = 10 } = req.query;
    const skip = (parseInt(page) - 1) * parseInt(limit);

    const query = { status: 'published' };
    if (tag) query.tags = tag.toLowerCase();
    if (author) query.author = author;

    const posts = await Post.find(query)
      .populate('author', 'username email avatar')
      .sort({ publishedAt: -1 })
      .skip(skip)
      .limit(parseInt(limit))
      .select('-content'); // Exclude full content for list view

    const total = await Post.countDocuments(query);

    res.json({
      posts,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        pages: Math.ceil(total / parseInt(limit))
      }
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET /api/posts/author/drafts
// @desc    Get all drafts for the authenticated author
// @access  Private (Author)
router.get('/author/drafts', auth, async (req, res) => {
  try {
    const posts = await Post.find({ author: req.user._id, status: 'draft' })
      .sort({ lastSaved: -1 })
      .populate('author', 'username email avatar');

    res.json(posts);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET /api/posts/author/:id
// @desc    Get a single post by ID for editing (author only)
// @access  Private (Author)
router.get('/author/:id', auth, async (req, res) => {
  try {
    const post = await Post.findOne({ _id: req.params.id, author: req.user._id })
      .populate('author', 'username email avatar');

    if (!post) {
      return res.status(404).json({ message: 'Post not found or not authorized' });
    }

    res.json(post);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET /api/posts/:slug
// @desc    Get a single post by slug
// @access  Public
router.get('/:slug', async (req, res) => {
  try {
    const post = await Post.findOne({ slug: req.params.slug, status: 'published' })
      .populate('author', 'username email avatar bio');

    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }

    // Increment views
    post.views += 1;
    await post.save();

    res.json(post);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   POST /api/posts
// @desc    Create a new post
// @access  Private (Author)
router.post('/', [
  auth,
  sanitizeInput,
  body('title').trim().notEmpty().withMessage('Title is required'),
  body('content').notEmpty().withMessage('Content is required')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { title, content, excerpt, tags, status, featuredImage } = req.body;

    // Generate unique slug
    let slug = slugify(title, { lower: true, strict: true });
    const existingPost = await Post.findOne({ slug });
    if (existingPost) {
      slug = `${slug}-${Date.now()}`;
    }

    const post = new Post({
      title,
      slug,
      content,
      excerpt,
      tags: tags ? tags.map(tag => tag.toLowerCase().trim()) : [],
      status: status || 'draft',
      author: req.user._id,
      featuredImage: featuredImage || ''
    });

    await post.save();
    await post.populate('author', 'username email avatar');

    res.status(201).json(post);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   PUT /api/posts/:id
// @desc    Update a post
// @access  Private (Author - own posts only)
router.put('/:id', [
  auth,
  sanitizeInput,
  body('title').optional().trim().notEmpty(),
  body('content').optional().notEmpty()
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const post = await Post.findById(req.params.id);
    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }

    // Check if user is the author
    if (post.author.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    const { title, content, excerpt, tags, status, featuredImage } = req.body;

    if (title && title !== post.title) {
      let slug = slugify(title, { lower: true, strict: true });
      const existingPost = await Post.findOne({ slug, _id: { $ne: post._id } });
      if (existingPost) {
        slug = `${slug}-${Date.now()}`;
      }
      post.slug = slug;
      post.title = title;
    }

    if (content) post.content = content;
    if (excerpt !== undefined) post.excerpt = excerpt;
    if (tags) post.tags = tags.map(tag => tag.toLowerCase().trim());
    if (status) post.status = status;
    if (featuredImage !== undefined) post.featuredImage = featuredImage;

    post.lastSaved = Date.now();
    await post.save();
    await post.populate('author', 'username email avatar');

    res.json(post);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   DELETE /api/posts/:id
// @desc    Delete a post
// @access  Private (Author - own posts only)
router.delete('/:id', auth, async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }

    if (post.author.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    // Delete associated comments
    await Comment.deleteMany({ post: post._id });
    await Post.findByIdAndDelete(req.params.id);

    res.json({ message: 'Post deleted successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET /api/posts/author/:id
// @desc    Get a single post by ID for editing (author only)
// @access  Private (Author)
router.get('/author/:id', auth, async (req, res) => {
  try {
    const post = await Post.findOne({ _id: req.params.id, author: req.user._id })
      .populate('author', 'username email avatar');

    if (!post) {
      return res.status(404).json({ message: 'Post not found or not authorized' });
    }

    res.json(post);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   POST /api/posts/:id/like
// @desc    Like/Unlike a post
// @access  Private
router.post('/:id/like', auth, async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }

    const userId = req.user._id.toString();
    const likedIndex = post.likedBy.findIndex(id => id.toString() === userId);

    if (likedIndex > -1) {
      post.likedBy.splice(likedIndex, 1);
      post.likes = Math.max(0, post.likes - 1);
    } else {
      post.likedBy.push(userId);
      post.likes += 1;
    }

    await post.save();
    res.json({ likes: post.likes, isLiked: likedIndex === -1 });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   POST /api/posts/:id/publish
// @desc    Publish a draft post (author only)
// @access  Private (Author - own posts only)
router.post('/:id/publish', auth, async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }

    // Check if user is the author
    if (post.author.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    if (post.status === 'published') {
      // Already published
      await post.populate('author', 'username email avatar');
      return res.json({ message: 'Post already published', post });
    }

    post.status = 'published';
    post.publishedAt = Date.now();
    post.lastSaved = Date.now();

    await post.save();
    await post.populate('author', 'username email avatar');

    res.json(post);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;

