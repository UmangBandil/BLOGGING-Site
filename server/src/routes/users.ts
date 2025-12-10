import express, { Response } from 'express';
import User from '../models/User.js';
import { AuthRequest, protect } from '../middleware/auth.js';

const router = express.Router();

// @route   GET /users/:id
// @desc    Get user profile
// @access  Public
router.get('/:id', async (req: AuthRequest, res: Response) => {
  try {
    const user = await User.findById(req.params.id).populate('followers following');

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.status(200).json(user);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   PUT /users/:id
// @desc    Update user profile
// @access  Private
router.put('/:id', protect, async (req: AuthRequest, res: Response) => {
  try {
    if (req.params.id !== req.user?._id.toString()) {
      return res.status(401).json({ message: 'Not authorized to update this profile' });
    }

    const { name, bio, avatar } = req.body;

    const user = await User.findByIdAndUpdate(
      req.params.id,
      { name, bio, avatar },
      { new: true, runValidators: true }
    );

    res.status(200).json(user);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   POST /users/:id/follow
// @desc    Follow a user
// @access  Private
router.post('/:id/follow', protect, async (req: AuthRequest, res: Response) => {
  try {
    if (req.params.id === req.user?._id.toString()) {
      return res.status(400).json({ message: 'Cannot follow yourself' });
    }

    const userToFollow = await User.findById(req.params.id);
    const currentUser = await User.findById(req.user?._id);

    if (!userToFollow || !currentUser) {
      return res.status(404).json({ message: 'User not found' });
    }

    if (currentUser.following.includes(userToFollow._id)) {
      currentUser.following = currentUser.following.filter(
        (id) => id.toString() !== userToFollow._id.toString()
      );
      userToFollow.followers = userToFollow.followers.filter(
        (id) => id.toString() !== currentUser._id.toString()
      );
    } else {
      currentUser.following.push(userToFollow._id);
      userToFollow.followers.push(currentUser._id);
    }

    await currentUser.save();
    await userToFollow.save();

    res.status(200).json({
      message: currentUser.following.includes(userToFollow._id) ? 'Followed' : 'Unfollowed',
    });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET /users
// @desc    Get all users
// @access  Public
router.get('/', async (req: AuthRequest, res: Response) => {
  try {
    const users = await User.find().select('-password');
    res.status(200).json(users);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

export default router;
