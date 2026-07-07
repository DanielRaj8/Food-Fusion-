import { motion } from 'framer-motion';
import { HiShoppingCart, HiHeart, HiStar, HiClock } from 'react-icons/hi';
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';

const FoodCard = ({ food, onWishlistToggle, isWishlisted = false }) => {
  const { addToCart } = useCart();

  const discountedPrice = food.discount > 0
    ? food.price * (1 - food.discount / 100)
    : food.price;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
      className="glass-card rounded-2xl overflow-hidden card-hover group"
    >
      {/* Image */}
      <Link to={`/food/${food._id}`} className="block relative overflow-hidden aspect-[4/3]">
        <img
          src={food.images?.[0] || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500'}
          alt={food.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          loading="lazy"
        />
        {/* Discount Badge */}
        {food.discount > 0 && (
          <div className="absolute top-3 left-3 badge badge-error text-white !bg-red-500 shadow-lg">
            {food.discount}% OFF
          </div>
        )}
        {/* Veg/Non-veg Badge */}
        <div className={`absolute top-3 right-3 w-6 h-6 rounded border-2 flex items-center justify-center ${
          food.isVeg ? 'border-green-500' : 'border-red-500'
        }`}>
          <div className={`w-3 h-3 rounded-full ${food.isVeg ? 'bg-green-500' : 'bg-red-500'}`} />
        </div>
        {/* Wishlist Button */}
        <button
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            onWishlistToggle?.(food._id);
          }}
          className={`absolute bottom-3 right-3 w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 ${
            isWishlisted
              ? 'bg-red-500 text-white shadow-lg'
              : 'bg-white/80 dark:bg-black/50 text-gray-600 dark:text-gray-300 hover:bg-red-500 hover:text-white'
          }`}
        >
          <HiHeart className="w-5 h-5" />
        </button>
      </Link>

      {/* Content */}
      <div className="p-5">
        {/* Category & Time */}
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-medium text-[var(--color-primary)] uppercase tracking-wider">
            {food.category?.name || 'Food'}
          </span>
          <span className="flex items-center gap-1 text-xs text-[var(--color-light-muted)] dark:text-[var(--color-dark-muted)]">
            <HiClock className="w-3.5 h-3.5" />
            {food.preparationTime || '20-30 min'}
          </span>
        </div>

        {/* Name */}
        <Link to={`/food/${food._id}`}>
          <h3 className="font-semibold text-lg mb-1 hover:text-[var(--color-primary)] transition-colors line-clamp-1 font-[var(--font-family-heading)]">
            {food.name}
          </h3>
        </Link>

        {/* Description */}
        <p className="text-sm text-[var(--color-light-muted)] dark:text-[var(--color-dark-muted)] mb-3 line-clamp-2">
          {food.description}
        </p>

        {/* Rating */}
        <div className="flex items-center gap-2 mb-4">
          <div className="flex items-center gap-1 bg-green-500/10 text-green-600 dark:text-green-400 px-2 py-1 rounded-lg text-xs font-bold">
            <HiStar className="w-3.5 h-3.5" />
            {food.rating?.toFixed(1) || '0.0'}
          </div>
          <span className="text-xs text-[var(--color-light-muted)] dark:text-[var(--color-dark-muted)]">
            ({food.numReviews || 0} reviews)
          </span>
        </div>

        {/* Price & Add to Cart */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-xl font-bold text-[var(--color-primary)]">
              ₹{Math.round(discountedPrice)}
            </span>
            {food.discount > 0 && (
              <span className="text-sm text-[var(--color-light-muted)] line-through">
                ₹{food.price}
              </span>
            )}
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => addToCart(food)}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl gradient-primary text-white text-sm font-semibold shadow-lg hover:shadow-[var(--color-primary)]/30 transition-shadow"
          >
            <HiShoppingCart className="w-4 h-4" />
            Add
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};

export default FoodCard;
