import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { HiShoppingCart, HiHeart, HiStar, HiClock, HiMinus, HiPlus, HiArrowLeft } from 'react-icons/hi';
import { useCart } from '../context/CartContext';
import FoodCard from '../components/cards/FoodCard';
import api from '../services/api';
import toast from 'react-hot-toast';

const FoodDetails = () => {
  const { id } = useParams();
  const { addToCart } = useCart();
  const [food, setFood] = useState(null);
  const [similar, setSimilar] = useState([]);
  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState(0);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('description');

  // Sample reviews for display
  const sampleReviews = [
    { _id: '1', user: { name: 'Priya S.' }, rating: 5, comment: 'Absolutely delicious! The flavors are incredible and the presentation is beautiful.', createdAt: '2026-06-15' },
    { _id: '2', user: { name: 'Rahul P.' }, rating: 4, comment: 'Great taste, generous portions. Will definitely order again!', createdAt: '2026-06-10' },
    { _id: '3', user: { name: 'Anita D.' }, rating: 5, comment: 'Best I\'ve had in the city. Fresh ingredients and perfect seasoning.', createdAt: '2026-06-05' },
  ];

  useEffect(() => {
    const fetchFood = async () => {
      setLoading(true);
      try {
        const { data } = await api.get(`/foods/${id}`);
        setFood(data);
        const { data: similarData } = await api.get(`/foods/${id}/similar`);
        setSimilar(similarData);
      } catch (err) {
        // Fallback data
        setFood({
          _id: id, name: 'Truffle Mushroom Pizza', description: 'Wood-fired pizza with truffle cream sauce, wild mushroom medley, fontina cheese, and fresh thyme. A gourmet masterpiece that combines the earthy richness of truffles with perfectly roasted wild mushrooms.', price: 549, discount: 15,
          images: ['https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=600', 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600', 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600'],
          category: { name: 'Pizza' }, rating: 4.9, numReviews: 203, isVeg: true, spiceLevel: 'mild', preparationTime: '20-30 min',
          ingredients: ['Pizza Dough', 'Truffle Cream', 'Wild Mushrooms', 'Fontina Cheese', 'Thyme', 'Olive Oil', 'Garlic'],
          nutritionalInfo: { calories: 820, protein: '28g', carbs: '72g', fat: '45g', fiber: '5g' },
        });
        setSimilar([]);
      } finally {
        setLoading(false);
      }
    };
    fetchFood();
    window.scrollTo(0, 0);
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-[var(--color-primary)] border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!food) return null;

  const discountedPrice = food.discount > 0 ? food.price * (1 - food.discount / 100) : food.price;

  return (
    <div className="min-h-screen py-8">
      <div className="container-custom">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm mb-8">
          <Link to="/menu" className="flex items-center gap-1 text-[var(--color-primary)] hover:underline">
            <HiArrowLeft className="w-4 h-4" /> Menu
          </Link>
          <span className="text-[var(--color-light-muted)]">/</span>
          <span className="text-[var(--color-light-muted)] dark:text-[var(--color-dark-muted)]">{food.category?.name}</span>
          <span className="text-[var(--color-light-muted)]">/</span>
          <span className="truncate">{food.name}</span>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Images */}
          <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }}>
            <div className="rounded-3xl overflow-hidden aspect-square glass-card">
              <img src={food.images?.[activeImage] || food.images?.[0]} alt={food.name} className="w-full h-full object-cover" />
            </div>
            {food.images?.length > 1 && (
              <div className="flex gap-3 mt-4">
                {food.images.map((img, i) => (
                  <button key={i} onClick={() => setActiveImage(i)} className={`w-20 h-20 rounded-2xl overflow-hidden border-2 transition-all ${activeImage === i ? 'border-[var(--color-primary)] shadow-lg' : 'border-transparent opacity-60 hover:opacity-100'}`}>
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </motion.div>

          {/* Details */}
          <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }}>
            {/* Category & Badges */}
            <div className="flex items-center gap-3 mb-3">
              <span className="badge badge-primary">{food.category?.name}</span>
              {food.discount > 0 && <span className="badge badge-error">{food.discount}% OFF</span>}
              <div className={`w-5 h-5 rounded border-2 flex items-center justify-center ${food.isVeg ? 'border-green-500' : 'border-red-500'}`}>
                <div className={`w-2.5 h-2.5 rounded-full ${food.isVeg ? 'bg-green-500' : 'bg-red-500'}`} />
              </div>
            </div>

            <h1 className="text-3xl sm:text-4xl font-bold font-[var(--font-family-heading)] mb-3">{food.name}</h1>

            {/* Rating & Time */}
            <div className="flex items-center gap-4 mb-6">
              <div className="flex items-center gap-1.5 bg-green-500/10 text-green-600 px-3 py-1.5 rounded-xl text-sm font-bold">
                <HiStar className="w-4 h-4" /> {food.rating?.toFixed(1)}
              </div>
              <span className="text-sm text-[var(--color-light-muted)]">({food.numReviews} reviews)</span>
              <span className="flex items-center gap-1 text-sm text-[var(--color-light-muted)]">
                <HiClock className="w-4 h-4" /> {food.preparationTime}
              </span>
            </div>

            {/* Price */}
            <div className="flex items-center gap-3 mb-8">
              <span className="text-4xl font-bold text-[var(--color-primary)]">₹{Math.round(discountedPrice)}</span>
              {food.discount > 0 && <span className="text-xl text-[var(--color-light-muted)] line-through">₹{food.price}</span>}
            </div>

            {/* Tabs */}
            <div className="flex gap-1 mb-6 glass-card rounded-2xl p-1.5 w-fit">
              {['description', 'ingredients', 'nutrition'].map(tab => (
                <button key={tab} onClick={() => setActiveTab(tab)} className={`px-5 py-2.5 rounded-xl text-sm font-medium transition-all capitalize ${activeTab === tab ? 'gradient-primary text-white' : 'hover:bg-[rgba(249,115,22,0.05)]'}`}>
                  {tab}
                </button>
              ))}
            </div>

            <div className="mb-8 min-h-[100px]">
              {activeTab === 'description' && (
                <p className="text-[var(--color-light-muted)] dark:text-[var(--color-dark-muted)] leading-relaxed">{food.description}</p>
              )}
              {activeTab === 'ingredients' && (
                <div className="flex flex-wrap gap-2">{food.ingredients?.map((ing, i) => <span key={i} className="px-4 py-2 rounded-full glass-card text-sm">{ing}</span>)}</div>
              )}
              {activeTab === 'nutrition' && (
                <div className="grid grid-cols-5 gap-3">
                  {Object.entries(food.nutritionalInfo || {}).map(([key, value]) => (
                    <div key={key} className="glass-card rounded-2xl p-4 text-center">
                      <p className="text-lg font-bold text-[var(--color-primary)]">{value}</p>
                      <p className="text-xs text-[var(--color-light-muted)] capitalize mt-1">{key}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Quantity & Add to Cart */}
            <div className="flex items-center gap-4 mb-6">
              <div className="flex items-center gap-3 glass-card rounded-2xl px-4 py-2.5">
                <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="w-9 h-9 rounded-xl bg-[var(--color-primary)]/10 flex items-center justify-center hover:bg-[var(--color-primary)]/20 transition-colors">
                  <HiMinus className="w-4 h-4 text-[var(--color-primary)]" />
                </button>
                <span className="w-10 text-center font-bold text-lg">{quantity}</span>
                <button onClick={() => setQuantity(quantity + 1)} className="w-9 h-9 rounded-xl bg-[var(--color-primary)]/10 flex items-center justify-center hover:bg-[var(--color-primary)]/20 transition-colors">
                  <HiPlus className="w-4 h-4 text-[var(--color-primary)]" />
                </button>
              </div>
              <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} onClick={() => { addToCart(food, quantity); toast.success(`Added ${quantity}x ${food.name} to cart`); }} className="btn-primary flex-1 !py-4 text-base">
                <HiShoppingCart className="w-5 h-5" /> Add to Cart — ₹{Math.round(discountedPrice * quantity)}
              </motion.button>
            </div>

            <button onClick={() => toast.success('Added to wishlist!')} className="btn-outline w-full !py-3.5">
              <HiHeart className="w-5 h-5" /> Add to Wishlist
            </button>
          </motion.div>
        </div>

        {/* Reviews */}
        <div className="mt-16">
          <h2 className="section-title mb-8">Customer <span className="gradient-text">Reviews</span></h2>
          <div className="grid md:grid-cols-3 gap-6">
            {sampleReviews.map(review => (
              <motion.div key={review._id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="glass-card rounded-2xl p-6">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-full gradient-primary flex items-center justify-center text-white font-bold">{review.user.name[0]}</div>
                  <div>
                    <p className="font-semibold text-sm">{review.user.name}</p>
                    <div className="flex gap-0.5">{[...Array(5)].map((_, i) => <HiStar key={i} className={`w-3.5 h-3.5 ${i < review.rating ? 'text-yellow-400' : 'text-gray-300'}`} />)}</div>
                  </div>
                </div>
                <p className="text-sm text-[var(--color-light-muted)] dark:text-[var(--color-dark-muted)]">{review.comment}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Similar Dishes */}
        {similar.length > 0 && (
          <div className="mt-16">
            <h2 className="section-title mb-8">Similar <span className="gradient-text">Dishes</span></h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {similar.map(f => <FoodCard key={f._id} food={f} />)}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default FoodDetails;
