import mongoose from 'mongoose';

const reviewSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  food: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Food',
    required: true,
  },
  rating: {
    type: Number,
    required: [true, 'Rating is required'],
    min: 1,
    max: 5,
  },
  comment: {
    type: String,
    required: [true, 'Review comment is required'],
    maxlength: [500, 'Comment cannot exceed 500 characters'],
  },
}, {
  timestamps: true,
});

// Prevent duplicate reviews from same user on same food
reviewSchema.index({ user: 1, food: 1 }, { unique: true });

// Static method to calculate average rating
reviewSchema.statics.calcAverageRating = async function (foodId) {
  const stats = await this.aggregate([
    { $match: { food: foodId } },
    {
      $group: {
        _id: '$food',
        numReviews: { $sum: 1 },
        avgRating: { $avg: '$rating' },
      },
    },
  ]);

  if (stats.length > 0) {
    await mongoose.model('Food').findByIdAndUpdate(foodId, {
      rating: Math.round(stats[0].avgRating * 10) / 10,
      numReviews: stats[0].numReviews,
    });
  } else {
    await mongoose.model('Food').findByIdAndUpdate(foodId, {
      rating: 0,
      numReviews: 0,
    });
  }
};

// Update rating after save
reviewSchema.post('save', function () {
  this.constructor.calcAverageRating(this.food);
});

// Update rating after delete
reviewSchema.post('findOneAndDelete', function (doc) {
  if (doc) {
    doc.constructor.calcAverageRating(doc.food);
  }
});

const Review = mongoose.model('Review', reviewSchema);
export default Review;
