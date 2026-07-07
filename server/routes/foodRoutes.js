import express from 'express';
import {
  getFoods, getFoodById, getFeaturedFoods, getSimilarFoods,
  createFood, updateFood, deleteFood, getSearchSuggestions,
} from '../controllers/foodController.js';
import { protect } from '../middleware/auth.js';
import { admin } from '../middleware/admin.js';
import { foodValidation } from '../middleware/validate.js';

const router = express.Router();

// Public routes
router.get('/', getFoods);
router.get('/featured', getFeaturedFoods);
router.get('/search/suggestions', getSearchSuggestions);
router.get('/:id', getFoodById);
router.get('/:id/similar', getSimilarFoods);

// Admin routes
router.post('/', protect, admin, foodValidation, createFood);
router.put('/:id', protect, admin, updateFood);
router.delete('/:id', protect, admin, deleteFood);

export default router;
