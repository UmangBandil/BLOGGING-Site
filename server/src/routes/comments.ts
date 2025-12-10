import express, { Response } from 'express';
import { body, validationResult } from 'express-validator';
import Comment from '../models/Comment.js';
import Post from '../models/Post.js';
import { AuthRequest, protect } from '../middleware/auth.js';

const router = express.Router();

// @route   POST /comments/:postId
// @desc    Create a comment
// @access  Private
router.post(
  '/:postId',
  protect,
  [body('content', 'Content is required').trim().notEmpty()],
  async (req: AuthRequest, res: Response) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    try {
      const { content } = req.body;
      const { postId } = req.params;

      const post = await Post.findById(postId);
      if (!post) {
        return res.status(404).json({ message: 'Post not found' });
      }

      const comment = new Comment({
        content,
        author: req.user?._id,
        post: postId,
      });

      await comment.save();
      await comment.populate('author', 'name avatar email');

      post.comments.push(comment._id);
      await post.save();

      res.status(201).json(comment);
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: 'Server error' });
    }
  }
);

// @route   PUT /comments/:id
// @desc    Update a comment
// @access  Private
router.put(
  '/:id',
  protect,
  [body('content', 'Content is required').trim().notEmpty()],
  async (req: AuthRequest, res: Response) => {
    try {
      let comment = await Comment.findById(req.params.id);

      if (!comment) {
        return res.status(404).json({ message: 'Comment not found' });
      }

      if (comment.author.toString() !== req.user?._id.toString()) {
        return res.status(401).json({ message: 'Not authorized to update this comment' });
      }

      comment.content = req.body.content;
      await comment.save();
      await comment.populate('author', 'name avatar email');

      res.status(200).json(comment);
    } catch (err) {
      res.status(500).json({ message: 'Server error' });
    }
  }
);

// @route   DELETE /comments/:id
// @desc    Delete a comment
// @access  Private
router.delete('/:id', protect, async (req: AuthRequest, res: Response) => {
  try {
    const comment = await Comment.findById(req.params.id);

    if (!comment) {
      return res.status(404).json({ message: 'Comment not found' });
    }

    if (comment.author.toString() !== req.user?._id.toString()) {
      return res.status(401).json({ message: 'Not authorized to delete this comment' });
    }

    await Comment.findByIdAndDelete(req.params.id);

    await Post.findByIdAndUpdate(comment.post, {
      $pull: { comments: comment._id },
    });

    res.status(200).json({ message: 'Comment deleted' });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   POST /comments/:id/like
// @desc    Like a comment
// @access  Private
router.post('/:id/like', protect, async (req: AuthRequest, res: Response) => {
  try {
    const comment = await Comment.findById(req.params.id);

    if (!comment) {
      return res.status(404).json({ message: 'Comment not found' });
    }

    if (comment.likes.includes(req.user?._id)) {
      comment.likes = comment.likes.filter((id) => id.toString() !== req.user?._id.toString());
    } else {
      comment.likes.push(req.user?._id);
    }

    await comment.save();
    res.status(200).json({ likes: comment.likes.length });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

export default router;
