import Wishlist from '../models/Wishlist.js';

// @desc    Get user wishlist
// @route   GET /api/wishlist
export const getWishlist = async (req, res) => {
  try {
    let wishlist = await Wishlist.findOne({ user: req.user._id })
      .populate('foods', 'name price images rating numReviews discount category isAvailable');

    if (!wishlist) {
      wishlist = await Wishlist.create({ user: req.user._id, foods: [] });
    }

    res.json(wishlist);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Add food to wishlist
// @route   POST /api/wishlist/:foodId
export const addToWishlist = async (req, res) => {
  try {
    let wishlist = await Wishlist.findOne({ user: req.user._id });

    if (!wishlist) {
      wishlist = await Wishlist.create({
        user: req.user._id,
        foods: [req.params.foodId],
      });
    } else {
      if (wishlist.foods.includes(req.params.foodId)) {
        return res.status(400).json({ message: 'Item already in wishlist' });
      }
      wishlist.foods.push(req.params.foodId);
      await wishlist.save();
    }

    const populated = await wishlist.populate(
      'foods', 'name price images rating numReviews discount category isAvailable'
    );
    res.json(populated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Remove food from wishlist
// @route   DELETE /api/wishlist/:foodId
export const removeFromWishlist = async (req, res) => {
  try {
    const wishlist = await Wishlist.findOne({ user: req.user._id });
    if (!wishlist) {
      return res.status(404).json({ message: 'Wishlist not found' });
    }

    wishlist.foods = wishlist.foods.filter(
      (id) => id.toString() !== req.params.foodId
    );
    await wishlist.save();

    const populated = await wishlist.populate(
      'foods', 'name price images rating numReviews discount category isAvailable'
    );
    res.json(populated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
