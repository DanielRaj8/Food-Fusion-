import { createContext, useContext, useState, useEffect } from 'react';
import toast from 'react-hot-toast';

const CartContext = createContext();

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used within CartProvider');
  return context;
};

export const CartProvider = ({ children }) => {
  const [items, setItems] = useState(() => {
    const saved = localStorage.getItem('foodfusion-cart');
    return saved ? JSON.parse(saved) : [];
  });
  const [coupon, setCoupon] = useState(null);

  // Persist cart to localStorage
  useEffect(() => {
    localStorage.setItem('foodfusion-cart', JSON.stringify(items));
  }, [items]);

  const addToCart = (food, quantity = 1) => {
    setItems(prev => {
      const existing = prev.find(item => item._id === food._id);
      if (existing) {
        toast.success(`Updated ${food.name} quantity`);
        return prev.map(item =>
          item._id === food._id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      toast.success(`${food.name} added to cart`);
      return [...prev, { ...food, quantity }];
    });
  };

  const removeFromCart = (foodId) => {
    setItems(prev => {
      const item = prev.find(i => i._id === foodId);
      if (item) toast.success(`${item.name} removed from cart`);
      return prev.filter(item => item._id !== foodId);
    });
  };

  const updateQuantity = (foodId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(foodId);
      return;
    }
    setItems(prev =>
      prev.map(item =>
        item._id === foodId ? { ...item, quantity } : item
      )
    );
  };

  const clearCart = () => {
    setItems([]);
    setCoupon(null);
  };

  const applyCoupon = (couponData) => {
    setCoupon(couponData);
    toast.success(`Coupon ${couponData.code} applied!`);
  };

  const removeCoupon = () => {
    setCoupon(null);
    toast.success('Coupon removed');
  };

  // Calculate totals
  const itemsPrice = items.reduce((sum, item) => {
    const price = item.discount > 0
      ? item.price * (1 - item.discount / 100)
      : item.price;
    return sum + price * item.quantity;
  }, 0);

  const taxPrice = Math.round(itemsPrice * 0.05 * 100) / 100; // 5% GST
  const deliveryFee = itemsPrice > 500 ? 0 : 40;
  const discountAmount = coupon?.discountAmount || 0;
  const totalPrice = Math.round((itemsPrice + taxPrice + deliveryFee - discountAmount) * 100) / 100;
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <CartContext.Provider value={{
      items, coupon,
      addToCart, removeFromCart, updateQuantity, clearCart,
      applyCoupon, removeCoupon,
      itemsPrice: Math.round(itemsPrice * 100) / 100,
      taxPrice, deliveryFee, discountAmount, totalPrice, totalItems,
    }}>
      {children}
    </CartContext.Provider>
  );
};
