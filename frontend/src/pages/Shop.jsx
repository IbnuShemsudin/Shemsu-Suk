import { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ProductCard from '../components/product/ProductCard';
import { SlidersHorizontal, Sparkles, Loader2 } from 'lucide-react';

const Shop = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState('All');

  // Categories stay static for the UI sidebar
  const categories = ['All', 'Electronics', 'Apparel', 'Accessories', 'Wellness'];

  // 1. Fetch data from your Express API
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const response = await fetch('http://localhost:5000/api/products');
        if (!response.ok) throw new Error('Network response was not ok');
        const data = await response.json();
        setProducts(data);
      } catch (error) {
        console.error("Failed to fetch products:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  // 2. Filter Logic (Now using live data)
  const filteredProducts = useMemo(() => {
    if (activeCategory === 'All') return products;
    return products.filter(p => p.category === activeCategory);
  }, [activeCategory, products]);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className="flex flex-col md:flex-row gap-12 py-6"
    >
      {/* Sidebar Filters */}
      <aside className="w-full md:w-64 space-y-8">
        <div>
          <h3 className="text-xl font-black mb-6 flex items-center gap-2">
            <SlidersHorizontal size={20} className="text-primary"/> Filters
          </h3>
          <div className="space-y-1">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`w-full text-left px-4 py-3 rounded-2xl text-sm font-bold transition-all duration-300 ${
                  activeCategory === cat 
                  ? 'bg-primary text-white shadow-lg shadow-primary/20' 
                  : 'hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-500 hover:text-gray-900 dark:hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* AI Context Widget */}
        <div className="relative p-6 bg-dark dark:bg-primary/10 rounded-[2rem] text-white border border-primary/20 overflow-hidden group">
          <div className="absolute -right-4 -top-4 text-primary/20 group-hover:scale-125 transition-transform duration-700">
            <Sparkles size={80} />
          </div>
          <p className="text-[10px] font-black uppercase tracking-widest text-primary mb-2">Neural Suggestion</p>
          <p className="text-sm font-medium leading-relaxed relative z-10">
            Scanning your vibe... {activeCategory === 'All' ? 'Explore the full collection.' : `Showing our best in ${activeCategory}.`}
          </p>
        </div>
      </aside>

      {/* Product Grid Container */}
      <div className="flex-1">
        <div className="flex justify-between items-center mb-10">
          <p className="text-sm font-bold text-gray-400">
            {loading ? 'Initializing...' : (
              <>Showing <span className="text-dark dark:text-white">{filteredProducts.length}</span> Masterpieces</>
            )}
          </p>
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-gray-400 uppercase tracking-tighter">Sort by:</span>
            <select className="bg-transparent border-none font-bold text-sm outline-none cursor-pointer focus:ring-0">
              <option>Curated (AI)</option>
              <option>Price: Low to High</option>
              <option>Price: High to Low</option>
            </select>
          </div>
        </div>

        {/* Loading State */}
        {loading ? (
          <div className="flex flex-col items-center justify-center py-40 text-gray-400">
            <Loader2 className="animate-spin mb-4" size={40} />
            <p className="font-bold animate-pulse">Syncing with Shemsu Cluster...</p>
          </div>
        ) : (
          <motion.div 
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10"
          >
            <AnimatePresence mode="popLayout">
              {filteredProducts.map(product => (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.2 }}
                  key={product._id}
                >
                  <ProductCard product={product} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        )}

        {!loading && filteredProducts.length === 0 && (
          <div className="text-center py-40">
            <p className="text-gray-400 italic">No products found in this category yet.</p>
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default Shop;