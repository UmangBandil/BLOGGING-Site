import express, { Response } from 'express';
import { body, validationResult } from 'express-validator';
import Post from '../models/Post.js';
import { AuthRequest, protect } from '../middleware/auth.js';

const router = express.Router();

// @route   POST /posts
// @desc    Create a new post
// @access  Private
router.post(
  '/',
  protect,
  [
    body('title', 'Title is required').trim().notEmpty(),
    body('content', 'Content is required').trim().notEmpty(),
  ],
  async (req: AuthRequest, res: Response) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    try {
      const { title, content, excerpt, tags, featured_image } = req.body;

      const post = new Post({
        title,
        content,
        excerpt: excerpt || content.substring(0, 200),
        author: req.user?._id,
        tags: tags || [],
        featured_image,
      });

      await post.save();
      await post.populate('author', 'name avatar email');

      res.status(201).json(post);
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: 'Server error' });
    }
  }
);

// @route   GET /posts
// @desc    Get all published posts
// @access  Public
router.get('/', async (req: AuthRequest, res: Response) => {
  try {
    const { page = 1, limit = 10, tag } = req.query;

    let query: any = { published: true };

    if (tag) {
      query.tags = tag;
    }

    const posts = await Post.find(query)
      .populate('author', 'name avatar email bio')
      .sort({ createdAt: -1 })
      .limit((Number(limit) as number) * 1)
      .skip((Number(page) - 1) * (Number(limit) as number));

    const total = await Post.countDocuments(query);

    res.status(200).json({
      posts,
      total,
      pages: Math.ceil(total / (Number(limit) as number)),
    });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET /posts/:id
// @desc    Get a single post
// @access  Public
router.get('/:id', async (req: AuthRequest, res: Response) => {
  try {
    const post = await Post.findByIdAndUpdate(req.params.id, { $inc: { views: 1 } }, { new: true })
      .populate('author', 'name avatar email bio')
      .populate({
        path: 'comments',
        populate: {
          path: 'author',
          select: 'name avatar email',
        },
      });

    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }

    res.status(200).json(post);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   PUT /posts/:id
// @desc    Update a post
// @access  Private
router.put(
  '/:id',
  protect,
  [body('title', 'Title is required').optional().trim().notEmpty()],
  async (req: AuthRequest, res: Response) => {
    try {
      let post = await Post.findById(req.params.id);

      if (!post) {
        return res.status(404).json({ message: 'Post not found' });
      }

      if (post.author.toString() !== req.user?._id.toString()) {
        return res.status(401).json({ message: 'Not authorized to update this post' });
      }

      const { title, content, excerpt, tags, featured_image, published } = req.body;

      if (title) post.title = title;
      if (content) post.content = content;
      if (excerpt) post.excerpt = excerpt;
      if (tags) post.tags = tags;
      if (featured_image) post.featured_image = featured_image;
      if (published !== undefined) post.published = published;

      await post.save();
      await post.populate('author', 'name avatar email');

      res.status(200).json(post);
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: 'Server error' });
    }
  }
);

// @route   DELETE /posts/:id
// @desc    Delete a post
// @access  Private
router.delete('/:id', protect, async (req: AuthRequest, res: Response) => {
  try {
    const post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }

    if (post.author.toString() !== req.user?._id.toString()) {
      return res.status(401).json({ message: 'Not authorized to delete this post' });
    }

    await Post.findByIdAndDelete(req.params.id);

    res.status(200).json({ message: 'Post deleted' });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   POST /posts/:id/like
// @desc    Like a post
// @access  Private
router.post('/:id/like', protect, async (req: AuthRequest, res: Response) => {
  try {
    const post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }

    if (post.likes.includes(req.user?._id)) {
      post.likes = post.likes.filter((id) => id.toString() !== req.user?._id.toString());
    } else {
      post.likes.push(req.user?._id);
    }

    await post.save();
    res.status(200).json({ likes: post.likes.length });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

export default router;
