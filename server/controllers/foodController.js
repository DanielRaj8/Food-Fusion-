import Food from '../models/Food.js';

// @desc    Get all foods with filters, search, sort, pagination
// @route   GET /api/foods
export const getFoods = async (req, res) => {
  try {
    const {
      page = 1,
      limit = 12,
      search,
      category,
      minPrice,
      maxPrice,
      rating,
      sort,
      isVeg,
      isFeatured,
    } = req.query;

    const query = { isAvailable: true };

    // Text search
    if (search) {
      query.$text = { $search: search };
    }

    // Category filter
    if (category) {
      query.category = category;
    }

    // Price range filter
    if (minPrice || maxPrice) {
      query.price = {};
      if (minPrice) query.price.$gte = Number(minPrice);
      if (maxPrice) query.price.$lte = Number(maxPrice);
    }

    // Rating filter
    if (rating) {
      query.rating = { $gte: Number(rating) };
    }

    // Veg filter
    if (isVeg !== undefined) {
      query.isVeg = isVeg === 'true';
    }

    // Featured filter
    if (isFeatured !== undefined) {
      query.isFeatured = isFeatured === 'true';
    }

    // Sort options
    let sortOption = { createdAt: -1 };
    if (sort === 'price-low') sortOption = { price: 1 };
    else if (sort === 'price-high') sortOption = { price: -1 };
    else if (sort === 'rating') sortOption = { rating: -1 };
    else if (sort === 'popular') sortOption = { numReviews: -1 };
    else if (sort === 'name') sortOption = { name: 1 };

    const pageNum = parseInt(page);
    const limitNum = parseInt(limit);
    const skip = (pageNum - 1) * limitNum;

    const total = await Food.countDocuments(query);
    const foods = await Food.find(query)
      .populate('category', 'name icon')
      .sort(sortOption)
      .skip(skip)
      .limit(limitNum);

    res.json({
      foods,
      page: pageNum,
      pages: Math.ceil(total / limitNum),
      total,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get single food by ID
// @route   GET /api/foods/:id
export const getFoodById = async (req, res) => {
  try {
    const food = await Food.findById(req.params.id).populate('category', 'name icon');
    if (!food) {
      return res.status(404).json({ message: 'Food not found' });
    }
    res.json(food);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get featured foods
// @route   GET /api/foods/featured
export const getFeaturedFoods = async (req, res) => {
  try {
    const foods = await Food.find({ isFeatured: true, isAvailable: true })
      .populate('category', 'name icon')
      .limit(8);
    res.json(foods);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get similar foods (same category)
// @route   GET /api/foods/:id/similar
export const getSimilarFoods = async (req, res) => {
  try {
    const food = await Food.findById(req.params.id);
    if (!food) {
      return res.status(404).json({ message: 'Food not found' });
    }

    const similar = await Food.find({
      category: food.category,
      _id: { $ne: food._id },
      isAvailable: true,
    })
      .populate('category', 'name icon')
      .limit(4);

    res.json(similar);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create food (Admin)
// @route   POST /api/foods
export const createFood = async (req, res) => {
  try {
    const food = await Food.create(req.body);
    const populated = await food.populate('category', 'name icon');
    res.status(201).json(populated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update food (Admin)
// @route   PUT /api/foods/:id
export const updateFood = async (req, res) => {
  try {
    const food = await Food.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    }).populate('category', 'name icon');

    if (!food) {
      return res.status(404).json({ message: 'Food not found' });
    }
    res.json(food);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete food (Admin)
// @route   DELETE /api/foods/:id
export const deleteFood = async (req, res) => {
  try {
    const food = await Food.findByIdAndDelete(req.params.id);
    if (!food) {
      return res.status(404).json({ message: 'Food not found' });
    }
    res.json({ message: 'Food deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Search suggestions
// @route   GET /api/foods/search/suggestions
export const getSearchSuggestions = async (req, res) => {
  try {
    const { q } = req.query;
    if (!q || q.length < 2) {
      return res.json([]);
    }

    const foods = await Food.find({
      name: { $regex: q, $options: 'i' },
      isAvailable: true,
    })
      .select('name price images rating')
      .limit(5);

    res.json(foods);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
