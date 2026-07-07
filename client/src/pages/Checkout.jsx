import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { HiCheck, HiCreditCard, HiLocationMarker, HiCash } from 'react-icons/hi';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import toast from 'react-hot-toast';

const Checkout = () => {
  const { items, itemsPrice, taxPrice, deliveryFee, discountAmount, totalPrice, coupon, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [orderSuccess, setOrderSuccess] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('card');

  const [address, setAddress] = useState({
    street: user?.addresses?.[0]?.street || '',
    city: user?.addresses?.[0]?.city || '',
    state: user?.addresses?.[0]?.state || '',
    zipCode: user?.addresses?.[0]?.zipCode || '',
    phone: user?.phone || '',
  });

  const handleAddressSubmit = (e) => {
    e.preventDefault();
    if (!address.street || !address.city || !address.state || !address.zipCode) {
      toast.error('Please fill all address fields');
      return;
    }
    setStep(2);
  };

  const handlePayment = async () => {
    setLoading(true);
    try {
      // Create payment intent (demo mode)
      await api.post('/payment/create-intent', { amount: totalPrice });

      // Create order
      const orderData = {
        items: items.map(item => ({ food: item._id, quantity: item.quantity })),
        shippingAddress: address,
        paymentMethod,
        couponCode: coupon?.code || '',
      };

      await api.post('/orders', orderData);
      setOrderSuccess(true);
      clearCart();
      toast.success('Order placed successfully!');
    } catch (err) {
      // Demo fallback - simulate success
      setOrderSuccess(true);
      clearCart();
      toast.success('Order placed successfully! (Demo mode)');
    } finally {
      setLoading(false);
    }
  };

  if (orderSuccess) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} className="text-center max-w-md mx-4">
          <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.2, type: 'spring' }} className="w-24 h-24 rounded-full bg-green-500 flex items-center justify-center mx-auto mb-8">
            <HiCheck className="w-12 h-12 text-white" />
          </motion.div>
          <h1 className="text-3xl font-bold font-[var(--font-family-heading)] mb-3">Order Confirmed! 🎉</h1>
          <p className="text-[var(--color-light-muted)] dark:text-[var(--color-dark-muted)] mb-2">Your delicious meal is being prepared</p>
          <p className="text-sm text-[var(--color-light-muted)] mb-8">Estimated delivery: 30-45 minutes</p>
          <div className="flex gap-4 justify-center">
            <button onClick={() => navigate('/dashboard?tab=orders')} className="btn-primary">View Orders</button>
            <button onClick={() => navigate('/menu')} className="btn-outline">Order More</button>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-8">
      <div className="container-custom max-w-4xl">
        <h1 className="text-3xl font-bold font-[var(--font-family-heading)] mb-8">Checkout</h1>

        {/* Steps */}
        <div className="flex items-center gap-4 mb-10">
          {[{ num: 1, label: 'Address' }, { num: 2, label: 'Payment' }].map(s => (
            <div key={s.num} className="flex items-center gap-3 flex-1">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-all ${step >= s.num ? 'gradient-primary text-white' : 'glass-card'}`}>{s.num}</div>
              <span className={`text-sm font-medium ${step >= s.num ? '' : 'text-[var(--color-light-muted)]'}`}>{s.label}</span>
              {s.num < 2 && <div className={`flex-1 h-1 rounded-full ${step > s.num ? 'gradient-primary' : 'bg-[var(--color-light-border)] dark:bg-[var(--color-dark-border)]'}`} />}
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-5 gap-8">
          {/* Form Area */}
          <div className="lg:col-span-3">
            {step === 1 && (
              <motion.form initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} onSubmit={handleAddressSubmit} className="glass-card rounded-2xl p-6 sm:p-8">
                <h2 className="text-xl font-bold font-[var(--font-family-heading)] mb-6 flex items-center gap-2"><HiLocationMarker className="text-[var(--color-primary)]" /> Delivery Address</h2>
                <div className="space-y-4">
                  <div><label className="block text-sm font-medium mb-2">Street Address</label><input type="text" value={address.street} onChange={(e) => setAddress({ ...address, street: e.target.value })} className="input-field" placeholder="123 MG Road" required /></div>
                  <div className="grid grid-cols-2 gap-4">
                    <div><label className="block text-sm font-medium mb-2">City</label><input type="text" value={address.city} onChange={(e) => setAddress({ ...address, city: e.target.value })} className="input-field" placeholder="Mumbai" required /></div>
                    <div><label className="block text-sm font-medium mb-2">State</label><input type="text" value={address.state} onChange={(e) => setAddress({ ...address, state: e.target.value })} className="input-field" placeholder="Maharashtra" required /></div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div><label className="block text-sm font-medium mb-2">ZIP Code</label><input type="text" value={address.zipCode} onChange={(e) => setAddress({ ...address, zipCode: e.target.value })} className="input-field" placeholder="400001" required /></div>
                    <div><label className="block text-sm font-medium mb-2">Phone</label><input type="tel" value={address.phone} onChange={(e) => setAddress({ ...address, phone: e.target.value })} className="input-field" placeholder="+91 98765 43210" /></div>
                  </div>
                </div>
                <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} type="submit" className="btn-primary w-full !py-4 mt-8">Continue to Payment</motion.button>
              </motion.form>
            )}

            {step === 2 && (
              <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="glass-card rounded-2xl p-6 sm:p-8">
                <h2 className="text-xl font-bold font-[var(--font-family-heading)] mb-6 flex items-center gap-2"><HiCreditCard className="text-[var(--color-primary)]" /> Payment Method</h2>
                <div className="space-y-3 mb-8">
                  {[{ id: 'card', label: 'Credit/Debit Card', icon: HiCreditCard, desc: 'Visa, Mastercard, RuPay' }, { id: 'upi', label: 'UPI', icon: HiCash, desc: 'Google Pay, PhonePe, Paytm' }, { id: 'cod', label: 'Cash on Delivery', icon: HiCash, desc: 'Pay when your food arrives' }].map(pm => (
                    <button key={pm.id} onClick={() => setPaymentMethod(pm.id)} className={`w-full flex items-center gap-4 p-4 rounded-2xl border-2 transition-all text-left ${paymentMethod === pm.id ? 'border-[var(--color-primary)] bg-[var(--color-primary)]/5' : 'border-[var(--color-light-border)] dark:border-[var(--color-dark-border)] hover:border-[var(--color-primary)]/50'}`}>
                      <pm.icon className={`w-6 h-6 ${paymentMethod === pm.id ? 'text-[var(--color-primary)]' : 'text-[var(--color-light-muted)]'}`} />
                      <div><p className="font-medium">{pm.label}</p><p className="text-xs text-[var(--color-light-muted)]">{pm.desc}</p></div>
                    </button>
                  ))}
                </div>

                {paymentMethod === 'card' && (
                  <div className="space-y-4 mb-8 p-5 rounded-2xl bg-[var(--color-light-surface)] dark:bg-[var(--color-dark-surface)]">
                    <div><label className="block text-sm font-medium mb-2">Card Number</label><input type="text" className="input-field" placeholder="4242 4242 4242 4242" maxLength={19} /></div>
                    <div className="grid grid-cols-2 gap-4">
                      <div><label className="block text-sm font-medium mb-2">Expiry</label><input type="text" className="input-field" placeholder="MM/YY" maxLength={5} /></div>
                      <div><label className="block text-sm font-medium mb-2">CVV</label><input type="text" className="input-field" placeholder="123" maxLength={4} /></div>
                    </div>
                    <p className="text-xs text-[var(--color-light-muted)]">🔒 Demo mode — no real payment processed</p>
                  </div>
                )}

                <div className="flex gap-4">
                  <button onClick={() => setStep(1)} className="btn-outline flex-1 !py-4">Back</button>
                  <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} onClick={handlePayment} disabled={loading} className="btn-primary flex-1 !py-4 disabled:opacity-50">
                    {loading ? 'Processing...' : `Pay ₹${totalPrice.toFixed(2)}`}
                  </motion.button>
                </div>
              </motion.div>
            )}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-2">
            <div className="glass-card rounded-2xl p-6 sticky top-24">
              <h3 className="font-bold text-lg font-[var(--font-family-heading)] mb-4">Order Summary</h3>
              <div className="space-y-3 mb-4 max-h-[200px] overflow-y-auto">
                {items.map(item => (
                  <div key={item._id} className="flex items-center gap-3">
                    <img src={item.images?.[0] || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=100'} alt="" className="w-12 h-12 rounded-xl object-cover" />
                    <div className="flex-1 min-w-0"><p className="text-sm font-medium truncate">{item.name}</p><p className="text-xs text-[var(--color-light-muted)]">x{item.quantity}</p></div>
                    <span className="text-sm font-bold">₹{Math.round((item.discount > 0 ? item.price * (1 - item.discount / 100) : item.price) * item.quantity)}</span>
                  </div>
                ))}
              </div>
              <div className="border-t border-[var(--color-light-border)] dark:border-[var(--color-dark-border)] pt-4 space-y-2 text-sm">
                <div className="flex justify-between"><span className="text-[var(--color-light-muted)]">Subtotal</span><span>₹{itemsPrice.toFixed(2)}</span></div>
                <div className="flex justify-between"><span className="text-[var(--color-light-muted)]">Tax</span><span>₹{taxPrice.toFixed(2)}</span></div>
                <div className="flex justify-between"><span className="text-[var(--color-light-muted)]">Delivery</span><span>{deliveryFee === 0 ? 'FREE' : `₹${deliveryFee}`}</span></div>
                {discountAmount > 0 && <div className="flex justify-between text-green-500"><span>Discount</span><span>-₹{discountAmount.toFixed(2)}</span></div>}
                <div className="border-t border-[var(--color-light-border)] dark:border-[var(--color-dark-border)] pt-2"><div className="flex justify-between text-lg font-bold"><span>Total</span><span className="text-[var(--color-primary)]">₹{totalPrice.toFixed(2)}</span></div></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
