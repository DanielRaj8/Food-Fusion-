import { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { HiSearch, HiAdjustments, HiX, HiSortDescending } from 'react-icons/hi';
import FoodCard from '../components/cards/FoodCard';
import api from '../services/api';
import { useDebounce } from '../hooks';

const Menu = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [foods, setFoods] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [totalPages, setTotalPages] = useState(1);
  const [total, setTotal] = useState(0);

  // Filter states
  const [search, setSearch] = useState(searchParams.get('search') || '');
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || '');
  const [sortBy, setSortBy] = useState('');
  const [priceRange, setPriceRange] = useState([0, 2000]);
  const [minRating, setMinRating] = useState(0);
  const [isVeg, setIsVeg] = useState(null);
  const [page, setPage] = useState(1);
  const [showFilters, setShowFilters] = useState(false);

  const debouncedSearch = useDebounce(search, 500);

  // Fetch categories
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const { data } = await api.get('/categories');
        setCategories(data);
      } catch (err) {
        // Use sample categories as fallback
        setCategories([
          { _id: '1', name: 'Burgers', icon: '🍔' },
          { _id: '2', name: 'Pizza', icon: '🍕' },
          { _id: '3', name: 'Sushi', icon: '🍣' },
          { _id: '4', name: 'Pasta', icon: '🍝' },
          { _id: '5', name: 'Salads', icon: '🥗' },
          { _id: '6', name: 'Desserts', icon: '🍰' },
          { _id: '7', name: 'Beverages', icon: '🥤' },
          { _id: '8', name: 'Indian', icon: '🍛' },
        ]);
      }
    };
    fetchCategories();
  }, []);

  // Fetch foods
  useEffect(() => {
    const fetchFoods = async () => {
      setLoading(true);
      try {
        const params = new URLSearchParams();
        if (debouncedSearch) params.append('search', debouncedSearch);
        if (selectedCategory) params.append('category', selectedCategory);
        if (sortBy) params.append('sort', sortBy);
        if (priceRange[0] > 0) params.append('minPrice', priceRange[0]);
        if (priceRange[1] < 2000) params.append('maxPrice', priceRange[1]);
        if (minRating > 0) params.append('rating', minRating);
        if (isVeg !== null) params.append('isVeg', isVeg);
        params.append('page', page);
        params.append('limit', 12);

        const { data } = await api.get(`/foods?${params.toString()}`);
        setFoods(data.foods);
        setTotalPages(data.pages);
        setTotal(data.total);
      } catch (err) {
        // Fallback sample data when API is not available
        setFoods([
          { _id: '1', name: 'Truffle Mushroom Pizza', description: 'Wood-fired pizza with truffle cream sauce, wild mushroom medley and fontina cheese.', price: 549, discount: 15, rating: 4.9, numReviews: 203, isVeg: true, preparationTime: '20-30 min', category: { name: 'Pizza' }, images: ['https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=500'] },
          { _id: '2', name: 'Dragon Roll', description: 'Inside-out roll with shrimp tempura, avocado, eel on top with unagi sauce.', price: 699, discount: 0, rating: 4.8, numReviews: 98, isVeg: false, preparationTime: '20-25 min', category: { name: 'Sushi' }, images: ['https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=500'] },
          { _id: '3', name: 'Classic Smash Burger', description: 'Double smashed beef patties with melted American cheese and signature sauce.', price: 299, discount: 10, rating: 4.8, numReviews: 124, isVeg: false, preparationTime: '15-20 min', category: { name: 'Burgers' }, images: ['https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500'] },
          { _id: '4', name: 'Molten Lava Cake', description: 'Warm dark chocolate cake with gooey molten center served with vanilla ice cream.', price: 349, discount: 0, rating: 4.9, numReviews: 234, isVeg: true, preparationTime: '15-20 min', category: { name: 'Desserts' }, images: ['https://images.unsplash.com/photo-1624353365286-3f8d62daad51?w=500'] },
          { _id: '5', name: 'Butter Chicken', description: 'Tender chicken in rich creamy tomato-butter sauce with aromatic spices.', price: 399, discount: 10, rating: 4.8, numReviews: 312, isVeg: false, preparationTime: '25-35 min', category: { name: 'Indian' }, images: ['https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=500'] },
          { _id: '6', name: 'Mediterranean Bowl', description: 'Quinoa with roasted vegetables, feta, hummus, olives and lemon vinaigrette.', price: 329, discount: 0, rating: 4.6, numReviews: 93, isVeg: true, preparationTime: '12-18 min', category: { name: 'Salads' }, images: ['https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=500'] },
          { _id: '7', name: 'Pepperoni Inferno', description: 'Loaded with spicy pepperoni, mozzarella, chili flakes and hot honey.', price: 499, discount: 0, rating: 4.7, numReviews: 156, isVeg: false, preparationTime: '20-30 min', category: { name: 'Pizza' }, images: ['https://images.unsplash.com/photo-1628840042765-356cda07504e?w=500'] },
          { _id: '8', name: 'Hyderabadi Biryani', description: 'Fragrant basmati rice layered with marinated meat and aromatic spices.', price: 449, discount: 5, rating: 4.9, numReviews: 287, isVeg: false, preparationTime: '35-45 min', category: { name: 'Indian' }, images: ['https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=500'] },
          { _id: '9', name: 'Veggie Supreme Burger', description: 'Crispy plant-based patty with avocado, roasted peppers and herb aioli.', price: 279, discount: 0, rating: 4.5, numReviews: 67, isVeg: true, preparationTime: '15-20 min', category: { name: 'Burgers' }, images: ['https://images.unsplash.com/photo-1520072959219-c595e6cdc07a?w=500'] },
          { _id: '10', name: 'Tiramisu', description: 'Classic Italian with espresso-soaked ladyfingers, mascarpone and cocoa.', price: 299, discount: 0, rating: 4.7, numReviews: 156, isVeg: true, preparationTime: '5 min', category: { name: 'Desserts' }, images: ['https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=500'] },
          { _id: '11', name: 'Lobster Truffle Linguine', description: 'Linguine in truffle cream with fresh lobster, cherry tomatoes and parmesan.', price: 749, discount: 0, rating: 4.7, numReviews: 87, isVeg: false, preparationTime: '25-35 min', category: { name: 'Pasta' }, images: ['https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=500'] },
          { _id: '12', name: 'Paneer Tikka Masala', description: 'Chargrilled paneer in smoky spiced tomato gravy with bell peppers.', price: 349, discount: 0, rating: 4.6, numReviews: 189, isVeg: true, preparationTime: '20-30 min', category: { name: 'Indian' }, images: ['https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=500'] },
        ]);
        setTotalPages(1);
        setTotal(12);
      } finally {
        setLoading(false);
      }
    };
    fetchFoods();
  }, [debouncedSearch, selectedCategory, sortBy, priceRange, minRating, isVeg, page]);

  const clearFilters = () => {
    setSearch('');
    setSelectedCategory('');
    setSortBy('');
    setPriceRange([0, 2000]);
    setMinRating(0);
    setIsVeg(null);
    setPage(1);
  };

  const hasActiveFilters = selectedCategory || sortBy || priceRange[0] > 0 || priceRange[1] < 2000 || minRating > 0 || isVeg !== null;

  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="gradient-hero py-16 sm:py-24">
        <div className="container-custom text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="text-3xl sm:text-5xl font-bold text-white font-[var(--font-family-heading)] mb-4">
              Our <span className="gradient-text">Menu</span>
            </h1>
            <p className="text-gray-300 max-w-xl mx-auto mb-8">
              Explore our curated collection of gourmet dishes crafted with passion
            </p>
            {/* Search */}
            <div className="max-w-xl mx-auto relative">
              <HiSearch className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                value={search}
                onChange={(e) => { setSearch(e.target.value); setPage(1); }}
                placeholder="Search dishes, ingredients, cuisine..."
                className="w-full py-4 pl-14 pr-5 rounded-2xl bg-white/10 backdrop-blur-md border border-white/10 text-white placeholder:text-gray-400 focus:border-[var(--color-primary)] focus:outline-none transition-colors text-base"
              />
            </div>
          </motion.div>
        </div>
      </div>

      {/* Content */}
      <div className="container-custom py-8">
        {/* Category Chips */}
        <div className="flex gap-3 overflow-x-auto pb-4 scrollbar-hide mb-6">
          <button
            onClick={() => { setSelectedCategory(''); setPage(1); }}
            className={`shrink-0 px-5 py-2.5 rounded-full text-sm font-medium transition-all ${
              !selectedCategory ? 'gradient-primary text-white shadow-lg' : 'glass-card hover:border-[var(--color-primary)]'
            }`}
          >
            All
          </button>
          {categories.map(cat => (
            <button
              key={cat._id || cat.name}
              onClick={() => { setSelectedCategory(cat._id || cat.name); setPage(1); }}
              className={`shrink-0 px-5 py-2.5 rounded-full text-sm font-medium transition-all flex items-center gap-2 ${
                selectedCategory === (cat._id || cat.name) ? 'gradient-primary text-white shadow-lg' : 'glass-card hover:border-[var(--color-primary)]'
              }`}
            >
              <span>{cat.icon}</span> {cat.name}
            </button>
          ))}
        </div>

        {/* Toolbar */}
        <div className="flex items-center justify-between gap-4 mb-8">
          <p className="text-sm text-[var(--color-light-muted)] dark:text-[var(--color-dark-muted)]">
            Showing <span className="font-semibold text-[var(--color-light-text)] dark:text-[var(--color-dark-text)]">{foods.length}</span> of {total} dishes
          </p>

          <div className="flex items-center gap-3">
            {/* Sort */}
            <div className="relative">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="appearance-none pl-4 pr-10 py-2.5 rounded-xl text-sm glass-card focus:outline-none focus:border-[var(--color-primary)] cursor-pointer bg-transparent"
              >
                <option value="">Sort By</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
                <option value="popular">Most Popular</option>
                <option value="name">Name A-Z</option>
              </select>
              <HiSortDescending className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 pointer-events-none text-[var(--color-light-muted)]" />
            </div>

            {/* Veg Toggle */}
            <button
              onClick={() => setIsVeg(isVeg === true ? null : true)}
              className={`px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${
                isVeg === true ? 'bg-green-500 text-white' : 'glass-card'
              }`}
            >
              🥬 Veg
            </button>

            {/* Filter Toggle */}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="p-2.5 rounded-xl glass-card hover:border-[var(--color-primary)] transition-colors relative"
            >
              <HiAdjustments className="w-5 h-5" />
              {hasActiveFilters && <div className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-[var(--color-primary)]" />}
            </button>

            {hasActiveFilters && (
              <button onClick={clearFilters} className="text-xs text-[var(--color-primary)] hover:underline">
                Clear all
              </button>
            )}
          </div>
        </div>

        {/* Advanced Filters Panel */}
        {showFilters && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="glass-card rounded-2xl p-6 mb-8"
          >
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div>
                <label className="block text-sm font-medium mb-3">Price Range</label>
                <div className="flex items-center gap-3">
                  <input type="number" value={priceRange[0]} onChange={(e) => setPriceRange([Number(e.target.value), priceRange[1]])} className="input-field !py-2 w-24 text-center" placeholder="Min" />
                  <span className="text-sm text-[var(--color-light-muted)]">to</span>
                  <input type="number" value={priceRange[1]} onChange={(e) => setPriceRange([priceRange[0], Number(e.target.value)])} className="input-field !py-2 w-24 text-center" placeholder="Max" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium mb-3">Min Rating</label>
                <div className="flex gap-2">
                  {[0, 3, 3.5, 4, 4.5].map(r => (
                    <button key={r} onClick={() => setMinRating(r)} className={`px-3 py-2 rounded-xl text-sm transition-all ${minRating === r ? 'gradient-primary text-white' : 'glass-card'}`}>
                      {r === 0 ? 'All' : `${r}+`}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Food Grid */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="glass-card rounded-2xl overflow-hidden animate-pulse">
                <div className="aspect-[4/3] bg-gray-200 dark:bg-gray-700" />
                <div className="p-5 space-y-3">
                  <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-3/4" />
                  <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-full" />
                  <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-2/3" />
                  <div className="flex justify-between items-center pt-2">
                    <div className="h-6 bg-gray-200 dark:bg-gray-700 rounded w-16" />
                    <div className="h-10 bg-gray-200 dark:bg-gray-700 rounded-xl w-20" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : foods.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {foods.map(food => (
              <FoodCard key={food._id} food={food} />
            ))}
          </div>
        ) : (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-20">
            <p className="text-6xl mb-4">🔍</p>
            <h3 className="text-xl font-bold mb-2">No dishes found</h3>
            <p className="text-[var(--color-light-muted)] dark:text-[var(--color-dark-muted)] mb-6">Try adjusting your filters or search query</p>
            <button onClick={clearFilters} className="btn-primary">Clear Filters</button>
          </motion.div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex justify-center gap-2 mt-12">
            {[...Array(totalPages)].map((_, i) => (
              <button
                key={i}
                onClick={() => { setPage(i + 1); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                className={`w-10 h-10 rounded-xl text-sm font-medium transition-all ${
                  page === i + 1 ? 'gradient-primary text-white' : 'glass-card hover:border-[var(--color-primary)]'
                }`}
              >
                {i + 1}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Menu;
