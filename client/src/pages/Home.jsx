import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { HiArrowRight, HiStar, HiClock, HiShieldCheck, HiTruck, HiSearch, HiChevronDown } from 'react-icons/hi';
import { FaUtensils, FaLeaf, FaAward, FaUsers } from 'react-icons/fa';
import FoodCard from '../components/cards/FoodCard';
import TestimonialCard from '../components/cards/TestimonialCard';

// ============================================
// Static sample data for the landing page
// (In production, these would come from the API)
// ============================================

const featuredDishes = [
  { _id: '1', name: 'Truffle Mushroom Pizza', description: 'Wood-fired pizza with truffle cream sauce, wild mushroom medley, fontina cheese, and fresh thyme.', price: 549, discount: 15, rating: 4.9, numReviews: 203, isVeg: true, preparationTime: '20-30 min', category: { name: 'Pizza' }, images: ['https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=500'] },
  { _id: '2', name: 'Dragon Roll', description: 'Inside-out roll with shrimp tempura, avocado, eel on top, drizzled with unagi sauce and sesame seeds.', price: 699, discount: 0, rating: 4.8, numReviews: 98, isVeg: false, preparationTime: '20-25 min', category: { name: 'Sushi' }, images: ['https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=500'] },
  { _id: '3', name: 'Classic Smash Burger', description: 'Double smashed beef patties with melted American cheese, caramelized onions, and signature sauce.', price: 299, discount: 10, rating: 4.8, numReviews: 124, isVeg: false, preparationTime: '15-20 min', category: { name: 'Burgers' }, images: ['https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500'] },
  { _id: '4', name: 'Molten Chocolate Lava Cake', description: 'Warm dark chocolate cake with a gooey molten center, served with vanilla bean ice cream.', price: 349, discount: 0, rating: 4.9, numReviews: 234, isVeg: true, preparationTime: '15-20 min', category: { name: 'Desserts' }, images: ['https://images.unsplash.com/photo-1624353365286-3f8d62daad51?w=500'] },
  { _id: '5', name: 'Butter Chicken', description: 'Tender chicken in rich, creamy tomato-butter sauce with aromatic spices. Served with basmati rice.', price: 399, discount: 10, rating: 4.8, numReviews: 312, isVeg: false, preparationTime: '25-35 min', category: { name: 'Indian' }, images: ['https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=500'] },
  { _id: '6', name: 'Mediterranean Bowl', description: 'Quinoa base with roasted vegetables, feta cheese, hummus, olives, and lemon-herb vinaigrette.', price: 329, discount: 0, rating: 4.6, numReviews: 93, isVeg: true, preparationTime: '12-18 min', category: { name: 'Salads' }, images: ['https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=500'] },
  { _id: '7', name: 'Hyderabadi Biryani', description: 'Fragrant basmati rice layered with marinated meat, saffron, and aromatic spices. Slow-cooked.', price: 449, discount: 5, rating: 4.9, numReviews: 287, isVeg: false, preparationTime: '35-45 min', category: { name: 'Indian' }, images: ['https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=500'] },
  { _id: '8', name: 'Lobster Truffle Linguine', description: 'Al dente linguine in truffle cream sauce with fresh lobster meat, cherry tomatoes, and parmesan.', price: 749, discount: 0, rating: 4.7, numReviews: 87, isVeg: false, preparationTime: '25-35 min', category: { name: 'Pasta' }, images: ['https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=500'] },
];

const categories = [
  { name: 'Burgers', icon: '🍔', count: 12 },
  { name: 'Pizza', icon: '🍕', count: 15 },
  { name: 'Sushi', icon: '🍣', count: 8 },
  { name: 'Pasta', icon: '🍝', count: 10 },
  { name: 'Salads', icon: '🥗', count: 7 },
  { name: 'Desserts', icon: '🍰', count: 9 },
  { name: 'Beverages', icon: '🥤', count: 11 },
  { name: 'Indian', icon: '🍛', count: 14 },
];

const testimonials = [
  { name: 'Priya Sharma', role: 'Regular Customer', rating: 5, comment: 'FoodFusion has completely changed my dining experience. The quality is exceptional and delivery is always on time. Their Truffle Pizza is to die for!' },
  { name: 'Rahul Patel', role: 'Food Blogger', rating: 5, comment: 'As a food blogger, I\'ve tried hundreds of restaurants. FoodFusion stands out with their innovative dishes and consistent quality. Highly recommended!' },
  { name: 'Anita Desai', role: 'Verified Customer', rating: 4, comment: 'Love the variety and the premium feel of FoodFusion. The butter chicken is absolutely authentic and the packaging is so thoughtful.' },
  { name: 'Vikram Singh', role: 'Food Enthusiast', rating: 5, comment: 'The best online food ordering experience! From browsing to delivery, everything is seamless. The Hyderabadi Biryani is unmatched!' },
  { name: 'Meera Nair', role: 'Health Conscious Eater', rating: 5, comment: 'Finally a place that serves delicious AND healthy food. Their Mediterranean Bowl is my go-to lunch. Fresh ingredients every single time.' },
  { name: 'Arjun Reddy', role: 'Loyal Customer', rating: 4, comment: 'Been ordering from FoodFusion for over a year now. Consistently great food, amazing deals, and the app is so easy to use.' },
];

const stats = [
  { icon: FaUtensils, value: '200+', label: 'Gourmet Dishes' },
  { icon: FaUsers, value: '50K+', label: 'Happy Customers' },
  { icon: FaAward, value: '15+', label: 'Awards Won' },
  { icon: FaLeaf, value: '100%', label: 'Fresh Ingredients' },
];

const faqs = [
  { q: 'What are your delivery hours?', a: 'We deliver from 10:00 AM to 11:00 PM, seven days a week. During festivals and special occasions, we extend our hours.' },
  { q: 'Is there a minimum order amount?', a: 'There is no minimum order amount! However, orders above ₹500 qualify for free delivery.' },
  { q: 'How can I track my order?', a: 'Once your order is confirmed, you can track it in real-time from your Dashboard under "Order History".' },
  { q: 'Do you offer vegetarian/vegan options?', a: 'Absolutely! We have a wide range of vegetarian and vegan dishes. Use the "Veg" filter on our menu to find them easily.' },
  { q: 'What is your refund policy?', a: 'If you\'re not satisfied with your order, contact us within 30 minutes of delivery for a full refund or replacement.' },
];

// ============================================
// Home Page Component
// ============================================

const Home = () => {
  const [openFaq, setOpenFaq] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/menu?search=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  return (
    <div className="overflow-hidden">
      {/* ============================================ */}
      {/* Hero Section */}
      {/* ============================================ */}
      <section className="relative min-h-[90vh] flex items-center gradient-hero overflow-hidden">
        {/* Background decorations */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 left-10 w-72 h-72 bg-[var(--color-primary)] rounded-full opacity-10 blur-[100px] animate-float" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-orange-400 rounded-full opacity-10 blur-[120px] animate-float" style={{ animationDelay: '3s' }} />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[var(--color-primary)] rounded-full opacity-5 blur-[150px]" />
        </div>

        <div className="container-custom relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="text-white"
            >
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/10 mb-6"
              >
                <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                <span className="text-sm font-medium">🔥 #1 Rated Restaurant Platform</span>
              </motion.div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold font-[var(--font-family-heading)] leading-[1.1] mb-6">
                Where Every <br />
                <span className="gradient-text">Flavor Tells</span>
                <br />a Story
              </h1>

              <p className="text-lg text-gray-300 mb-8 max-w-lg leading-relaxed">
                Discover a world of culinary excellence. From artisan pizzas to gourmet sushi,
                experience the perfect fusion of flavors delivered to your door.
              </p>

              {/* Search Bar */}
              <form onSubmit={handleSearch} className="flex gap-3 mb-8 max-w-lg">
                <div className="flex-1 relative">
                  <HiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search for dishes, cuisines..."
                    className="w-full py-4 pl-12 pr-4 rounded-2xl bg-white/10 backdrop-blur-md border border-white/10 text-white placeholder:text-gray-400 focus:border-[var(--color-primary)] focus:outline-none transition-colors"
                  />
                </div>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  type="submit"
                  className="btn-primary !rounded-2xl !px-8 text-base"
                >
                  Search
                </motion.button>
              </form>

              {/* Trust Badges */}
              <div className="flex items-center gap-6 flex-wrap">
                <div className="flex items-center gap-2 text-sm text-gray-300">
                  <HiClock className="w-5 h-5 text-[var(--color-primary)]" />
                  30 min delivery
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-300">
                  <HiShieldCheck className="w-5 h-5 text-green-400" />
                  100% Hygienic
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-300">
                  <HiTruck className="w-5 h-5 text-blue-400" />
                  Free delivery 500+
                </div>
              </div>
            </motion.div>

            {/* Right - Hero Image */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="hidden lg:block relative"
            >
              <div className="relative w-full aspect-square max-w-[500px] mx-auto">
                {/* Main food image */}
                <motion.div
                  animate={{ y: [0, -15, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  className="relative z-10"
                >
                  <img
                    src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600"
                    alt="Gourmet food spread"
                    className="w-full h-full object-cover rounded-3xl shadow-2xl"
                  />
                </motion.div>

                {/* Floating cards */}
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                  className="absolute -top-4 -right-4 glass rounded-2xl p-4 shadow-xl z-20"
                >
                  <div className="flex items-center gap-2">
                    <HiStar className="text-yellow-400 w-6 h-6" />
                    <div>
                      <p className="text-white font-bold text-lg">4.9</p>
                      <p className="text-gray-300 text-xs">2K+ Reviews</p>
                    </div>
                  </div>
                </motion.div>

                <motion.div
                  animate={{ y: [0, 10, 0] }}
                  transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                  className="absolute -bottom-4 -left-4 glass rounded-2xl p-4 shadow-xl z-20"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full gradient-primary flex items-center justify-center">
                      <HiTruck className="text-white w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-white font-semibold text-sm">Free Delivery</p>
                      <p className="text-gray-300 text-xs">On orders ₹500+</p>
                    </div>
                  </div>
                </motion.div>

                {/* Glow effect */}
                <div className="absolute inset-0 rounded-3xl bg-gradient-to-tr from-[var(--color-primary)]/30 to-transparent opacity-50 blur-2xl -z-10" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ============================================ */}
      {/* Stats Section */}
      {/* ============================================ */}
      <section className="py-16 bg-[var(--color-light-card)] dark:bg-[var(--color-dark-card)] border-y border-[var(--color-light-border)] dark:border-[var(--color-dark-border)]">
        <div className="container-custom">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map(({ icon: Icon, value, label }, index) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center"
              >
                <Icon className="w-8 h-8 text-[var(--color-primary)] mx-auto mb-3" />
                <h3 className="text-3xl font-bold font-[var(--font-family-heading)] mb-1">{value}</h3>
                <p className="text-sm text-[var(--color-light-muted)] dark:text-[var(--color-dark-muted)]">{label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================ */}
      {/* Categories Section */}
      {/* ============================================ */}
      <section className="section">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="badge badge-primary mb-4">🍽️ EXPLORE</span>
            <h2 className="section-title">Browse by <span className="gradient-text">Category</span></h2>
            <p className="section-subtitle mx-auto">Find your favorite cuisine from our diverse collection</p>
          </motion.div>

          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4">
            {categories.map((cat, index) => (
              <motion.div
                key={cat.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
              >
                <Link
                  to={`/menu?category=${cat.name}`}
                  className="glass-card rounded-2xl p-5 text-center card-hover block group"
                >
                  <span className="text-4xl block mb-3 group-hover:scale-125 transition-transform duration-300">
                    {cat.icon}
                  </span>
                  <h3 className="font-semibold text-sm mb-1">{cat.name}</h3>
                  <p className="text-xs text-[var(--color-light-muted)] dark:text-[var(--color-dark-muted)]">
                    {cat.count} items
                  </p>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================ */}
      {/* Featured Dishes Section */}
      {/* ============================================ */}
      <section className="section !pt-0">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 mb-12"
          >
            <div>
              <span className="badge badge-primary mb-4">⭐ CHEF'S PICKS</span>
              <h2 className="section-title">Featured <span className="gradient-text">Dishes</span></h2>
              <p className="section-subtitle">Handpicked by our master chefs for an unforgettable experience</p>
            </div>
            <Link to="/menu" className="btn-outline !py-2.5 !px-5 text-sm shrink-0">
              View Full Menu <HiArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredDishes.slice(0, 8).map((food) => (
              <FoodCard key={food._id} food={food} />
            ))}
          </div>
        </div>
      </section>

      {/* ============================================ */}
      {/* Special Offers Banner */}
      {/* ============================================ */}
      <section className="py-20">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative rounded-3xl overflow-hidden gradient-primary p-8 md:p-16"
          >
            <div className="absolute inset-0 overflow-hidden">
              <div className="absolute -top-20 -right-20 w-80 h-80 bg-white/10 rounded-full blur-3xl" />
              <div className="absolute -bottom-20 -left-20 w-60 h-60 bg-white/10 rounded-full blur-3xl" />
            </div>

            <div className="relative z-10 grid md:grid-cols-2 gap-8 items-center">
              <div className="text-white">
                <span className="inline-block px-4 py-1.5 rounded-full bg-white/20 text-sm font-semibold mb-4">
                  🎉 LIMITED TIME OFFER
                </span>
                <h2 className="text-3xl md:text-5xl font-bold font-[var(--font-family-heading)] mb-4 leading-tight">
                  Get 50% Off<br />Your First Order
                </h2>
                <p className="text-white/80 mb-6 max-w-md">
                  New to FoodFusion? Enjoy a special welcome discount on your very first order. Use code WELCOME50 at checkout.
                </p>
                <div className="flex flex-wrap gap-4">
                  <Link to="/menu" className="bg-white text-[var(--color-primary-dark)] px-8 py-3.5 rounded-2xl font-bold hover:bg-gray-100 transition-colors inline-flex items-center gap-2">
                    Order Now <HiArrowRight />
                  </Link>
                  <div className="flex items-center gap-3 px-6 py-3 rounded-2xl bg-white/10 border border-white/20">
                    <span className="font-mono font-bold text-lg tracking-wider">WELCOME50</span>
                  </div>
                </div>
              </div>
              <div className="hidden md:block">
                <img
                  src="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=500"
                  alt="Special offer food"
                  className="w-80 h-80 object-cover rounded-3xl mx-auto shadow-2xl rotate-3 hover:rotate-0 transition-transform duration-500"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ============================================ */}
      {/* About FoodFusion Section */}
      {/* ============================================ */}
      <section className="section bg-[var(--color-light-card)] dark:bg-[var(--color-dark-card)]">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <img
                src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600"
                alt="Restaurant ambiance"
                className="rounded-3xl shadow-2xl w-full aspect-[4/3] object-cover"
              />
              <div className="absolute -bottom-6 -right-6 glass-card rounded-2xl p-5 shadow-xl">
                <div className="flex items-center gap-3">
                  <div className="w-14 h-14 rounded-2xl gradient-primary flex items-center justify-center">
                    <FaAward className="text-white w-7 h-7" />
                  </div>
                  <div>
                    <p className="font-bold text-lg">15+ Awards</p>
                    <p className="text-sm text-[var(--color-light-muted)] dark:text-[var(--color-dark-muted)]">Culinary Excellence</p>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="badge badge-primary mb-4">🏆 ABOUT US</span>
              <h2 className="section-title">Why Choose <span className="gradient-text">FoodFusion</span>?</h2>
              <p className="text-[var(--color-light-muted)] dark:text-[var(--color-dark-muted)] mb-8 leading-relaxed">
                At FoodFusion, we believe that food is more than just sustenance — it's an experience. 
                Our master chefs blend traditional techniques with modern innovation to create dishes 
                that tantalize every sense.
              </p>

              <div className="space-y-5">
                {[
                  { icon: FaLeaf, title: 'Fresh Ingredients', desc: 'We source only the finest, freshest ingredients from trusted local farms.' },
                  { icon: FaUtensils, title: 'Expert Chefs', desc: 'Our team of world-class chefs brings decades of culinary experience.' },
                  { icon: HiTruck, title: 'Fast Delivery', desc: 'Hot, fresh food delivered to your doorstep in 30 minutes or less.' },
                ].map(({ icon: Icon, title, desc }) => (
                  <div key={title} className="flex gap-4 items-start">
                    <div className="w-12 h-12 rounded-2xl bg-[var(--color-primary)]/10 flex items-center justify-center shrink-0">
                      <Icon className="w-6 h-6 text-[var(--color-primary)]" />
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1">{title}</h4>
                      <p className="text-sm text-[var(--color-light-muted)] dark:text-[var(--color-dark-muted)]">{desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ============================================ */}
      {/* Testimonials Section */}
      {/* ============================================ */}
      <section className="section">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="badge badge-primary mb-4">💬 TESTIMONIALS</span>
            <h2 className="section-title">What Our <span className="gradient-text">Customers Say</span></h2>
            <p className="section-subtitle mx-auto">Real reviews from real food lovers</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <TestimonialCard key={i} testimonial={t} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ============================================ */}
      {/* FAQ Section */}
      {/* ============================================ */}
      <section className="section bg-[var(--color-light-card)] dark:bg-[var(--color-dark-card)]">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="badge badge-primary mb-4">❓ FAQ</span>
            <h2 className="section-title">Frequently Asked <span className="gradient-text">Questions</span></h2>
          </motion.div>

          <div className="max-w-3xl mx-auto space-y-4">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="glass-card rounded-2xl overflow-hidden"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  className="w-full flex items-center justify-between p-5 text-left font-medium"
                >
                  <span>{faq.q}</span>
                  <HiChevronDown className={`w-5 h-5 text-[var(--color-primary)] transition-transform duration-300 shrink-0 ml-4 ${openFaq === index ? 'rotate-180' : ''}`} />
                </button>
                <motion.div
                  initial={false}
                  animate={{ height: openFaq === index ? 'auto' : 0, opacity: openFaq === index ? 1 : 0 }}
                  transition={{ duration: 0.3 }}
                  className="overflow-hidden"
                >
                  <p className="px-5 pb-5 text-sm text-[var(--color-light-muted)] dark:text-[var(--color-dark-muted)] leading-relaxed">
                    {faq.a}
                  </p>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================ */}
      {/* CTA Section */}
      {/* ============================================ */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 gradient-hero opacity-90" />
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-[var(--color-primary)] rounded-full opacity-20 blur-[100px]" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-orange-300 rounded-full opacity-15 blur-[120px]" />
        </div>

        <div className="container-custom relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-5xl font-bold text-white font-[var(--font-family-heading)] mb-6">
              Ready to Experience <span className="gradient-text">FoodFusion</span>?
            </h2>
            <p className="text-gray-300 max-w-2xl mx-auto mb-10 text-lg">
              Join thousands of food lovers who have made FoodFusion their go-to dining platform.
              Your next favorite meal is just a click away.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/menu" className="bg-white text-[var(--color-primary-dark)] px-10 py-4 rounded-2xl font-bold text-lg hover:bg-gray-100 transition-colors inline-flex items-center justify-center gap-2">
                Explore Menu <HiArrowRight />
              </Link>
              <Link to="/register" className="border-2 border-white text-white px-10 py-4 rounded-2xl font-bold text-lg hover:bg-white/10 transition-colors inline-flex items-center justify-center gap-2">
                Create Account
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;
