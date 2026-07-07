import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { HiTrash, HiPlus, HiMinus, HiArrowRight, HiShoppingCart, HiTag } from 'react-icons/hi';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import toast from 'react-hot-toast';

const Cart = () => {
  const { items, updateQuantity, removeFromCart, clearCart, itemsPrice, taxPrice, deliveryFee, discountAmount, totalPrice, coupon, applyCoupon, removeCoupon } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [couponCode, setCouponCode] = useState('');
  const [couponLoading, setCouponLoading] = useState(false);

  const handleApplyCoupon = async () => {
    if (!couponCode.trim()) return toast.error('Enter a coupon code');
    setCouponLoading(true);
    try {
      const { data } = await api.post('/coupons/validate', { code: couponCode, orderTotal: itemsPrice });
      applyCoupon(data);
      setCouponCode('');
    } catch (err) {
      // Demo mode fallback
      if (couponCode.toUpperCase() === 'WELCOME50') {
        applyCoupon({ code: 'WELCOME50', discountAmount: Math.min(itemsPrice * 0.5, 200), description: '50% off (max ₹200)' });
      } else if (couponCode.toUpperCase() === 'FUSION20') {
        applyCoupon({ code: 'FUSION20', discountAmount: Math.min(itemsPrice * 0.2, 300), description: '20% off (max ₹300)' });
      } else {
        toast.error('Invalid coupon code');
      }
    } finally {
      setCouponLoading(false);
    }
  };

  const handleCheckout = () => {
    if (!user) { toast.error('Please login to proceed'); navigate('/login'); return; }
    navigate('/checkout');
  };

  if (items.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center">
          <HiShoppingCart className="w-24 h-24 text-[var(--color-light-muted)] dark:text-[var(--color-dark-muted)] mx-auto mb-6" />
          <h2 className="text-2xl font-bold font-[var(--font-family-heading)] mb-3">Your Cart is Empty</h2>
          <p className="text-[var(--color-light-muted)] dark:text-[var(--color-dark-muted)] mb-8">Add some delicious items from our menu</p>
          <Link to="/menu" className="btn-primary">Explore Menu <HiArrowRight className="w-4 h-4" /></Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-8">
      <div className="container-custom">
        <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-3xl font-bold font-[var(--font-family-heading)] mb-8">
          Shopping <span className="gradient-text">Cart</span>
        </motion.h1>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            <AnimatePresence>
              {items.map(item => {
                const price = item.discount > 0 ? item.price * (1 - item.discount / 100) : item.price;
                return (
                  <motion.div key={item._id} layout initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="glass-card rounded-2xl p-4 sm:p-6">
                    <div className="flex gap-4 sm:gap-6">
                      <Link to={`/food/${item._id}`} className="shrink-0">
                        <img src={item.images?.[0] || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=200'} alt={item.name} className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl object-cover" />
                      </Link>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <Link to={`/food/${item._id}`} className="font-semibold text-lg hover:text-[var(--color-primary)] transition-colors line-clamp-1">{item.name}</Link>
                            <p className="text-sm text-[var(--color-light-muted)] dark:text-[var(--color-dark-muted)] mt-0.5">{item.category?.name || 'Food'}</p>
                          </div>
                          <button onClick={() => removeFromCart(item._id)} className="p-2 rounded-xl text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 transition-colors shrink-0">
                            <HiTrash className="w-5 h-5" />
                          </button>
                        </div>
                        <div className="flex items-center justify-between mt-4">
                          <div className="flex items-center gap-2 glass-card rounded-xl px-2 py-1">
                            <button onClick={() => updateQuantity(item._id, item.quantity - 1)} className="w-8 h-8 rounded-lg bg-[var(--color-primary)]/10 flex items-center justify-center"><HiMinus className="w-3 h-3 text-[var(--color-primary)]" /></button>
                            <span className="w-8 text-center font-bold">{item.quantity}</span>
                            <button onClick={() => updateQuantity(item._id, item.quantity + 1)} className="w-8 h-8 rounded-lg bg-[var(--color-primary)]/10 flex items-center justify-center"><HiPlus className="w-3 h-3 text-[var(--color-primary)]" /></button>
                          </div>
                          <div className="text-right">
                            <p className="font-bold text-lg text-[var(--color-primary)]">₹{Math.round(price * item.quantity)}</p>
                            {item.discount > 0 && <p className="text-xs text-[var(--color-light-muted)] line-through">₹{item.price * item.quantity}</p>}
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
            <button onClick={clearCart} className="text-sm text-red-500 hover:underline mt-2">Clear Cart</button>
          </div>

          {/* Order Summary */}
          <div>
            <div className="glass-card rounded-2xl p-6 sticky top-24">
              <h3 className="font-bold text-lg font-[var(--font-family-heading)] mb-6">Order Summary</h3>

              {/* Coupon */}
              <div className="mb-6">
                {coupon ? (
                  <div className="flex items-center justify-between p-3 rounded-xl bg-green-500/10 border border-green-500/20">
                    <div className="flex items-center gap-2"><HiTag className="text-green-500" /><span className="text-sm font-medium text-green-600">{coupon.code} applied</span></div>
                    <button onClick={removeCoupon} className="text-xs text-red-500 hover:underline">Remove</button>
                  </div>
                ) : (
                  <div className="flex gap-2">
                    <input type="text" value={couponCode} onChange={(e) => setCouponCode(e.target.value)} placeholder="Coupon code" className="input-field !py-3 text-sm flex-1" />
                    <button onClick={handleApplyCoupon} disabled={couponLoading} className="btn-outline !py-3 !px-5 text-sm shrink-0">{couponLoading ? '...' : 'Apply'}</button>
                  </div>
                )}
                <p className="text-xs text-[var(--color-light-muted)] mt-2">Try: WELCOME50, FUSION20</p>
              </div>

              <div className="space-y-3 text-sm">
                <div className="flex justify-between"><span className="text-[var(--color-light-muted)] dark:text-[var(--color-dark-muted)]">Subtotal</span><span>₹{itemsPrice.toFixed(2)}</span></div>
                <div className="flex justify-between"><span className="text-[var(--color-light-muted)] dark:text-[var(--color-dark-muted)]">Tax (5% GST)</span><span>₹{taxPrice.toFixed(2)}</span></div>
                <div className="flex justify-between"><span className="text-[var(--color-light-muted)] dark:text-[var(--color-dark-muted)]">Delivery</span><span className={deliveryFee === 0 ? 'text-green-500 font-medium' : ''}>{deliveryFee === 0 ? 'FREE' : `₹${deliveryFee}`}</span></div>
                {discountAmount > 0 && <div className="flex justify-between text-green-500"><span>Discount</span><span>-₹{discountAmount.toFixed(2)}</span></div>}
                <div className="border-t border-[var(--color-light-border)] dark:border-[var(--color-dark-border)] pt-3 mt-3">
                  <div className="flex justify-between text-lg font-bold"><span>Total</span><span className="text-[var(--color-primary)]">₹{totalPrice.toFixed(2)}</span></div>
                </div>
              </div>

              <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} onClick={handleCheckout} className="btn-primary w-full !py-4 mt-6 text-base">
                Proceed to Checkout <HiArrowRight className="w-5 h-5" />
              </motion.button>

              <Link to="/menu" className="block text-center mt-4 text-sm text-[var(--color-primary)] hover:underline">
                Continue Shopping
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
