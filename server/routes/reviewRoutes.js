import express from 'express';
import { getReviewsByFood, createReview, updateReview, deleteReview } from '../controllers/reviewController.js';
import { protect } from '../middleware/auth.js';
import { reviewValidation } from '../middleware/validate.js';

const router = express.Router();

router.get('/food/:foodId', getReviewsByFood);
router.post('/', protect, reviewValidation, createReview);
router.put('/:id', protect, updateReview);
router.delete('/:id', protect, deleteReview);

export default router;
