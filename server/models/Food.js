import mongoose from 'mongoose';

const foodSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Food name is required'],
    trim: true,
    maxlength: [100, 'Name cannot exceed 100 characters'],
  },
  description: {
    type: String,
    required: [true, 'Description is required'],
    maxlength: [1000, 'Description cannot exceed 1000 characters'],
  },
  price: {
    type: Number,
    required: [true, 'Price is required'],
    min: [0, 'Price cannot be negative'],
  },
  images: [{
    type: String,
    default: '/uploads/default-food.jpg',
  }],
  category: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Category',
    required: [true, 'Category is required'],
  },
  ingredients: [{
    type: String,
  }],
  nutritionalInfo: {
    calories: { type: Number, default: 0 },
    protein: { type: String, default: '0g' },
    carbs: { type: String, default: '0g' },
    fat: { type: String, default: '0g' },
    fiber: { type: String, default: '0g' },
  },
  rating: {
    type: Number,
    default: 0,
    min: 0,
    max: 5,
  },
  numReviews: {
    type: Number,
    default: 0,
  },
  isAvailable: {
    type: Boolean,
    default: true,
  },
  isFeatured: {
    type: Boolean,
    default: false,
  },
  isVeg: {
    type: Boolean,
    default: false,
  },
  spiceLevel: {
    type: String,
    enum: ['mild', 'medium', 'hot', 'extra-hot'],
    default: 'medium',
  },
  preparationTime: {
    type: String,
    default: '20-30 min',
  },
  discount: {
    type: Number,
    default: 0,
    min: 0,
    max: 100,
  },
  tags: [{
    type: String,
  }],
}, {
  timestamps: true,
});

// Index for search
foodSchema.index({ name: 'text', description: 'text', tags: 'text' });

// Virtual for discounted price
foodSchema.virtual('discountedPrice').get(function () {
  return this.discount > 0 ? this.price * (1 - this.discount / 100) : this.price;
});

foodSchema.set('toJSON', { virtuals: true });
foodSchema.set('toObject', { virtuals: true });

const Food = mongoose.model('Food', foodSchema);
export default Food;
