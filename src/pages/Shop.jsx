import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ProductCard from '../components/product/ProductCard';
import { SlidersHorizontal, Sparkles } from 'lucide-react';

const Shop = () => {
  const [activeCategory, setActiveCategory] = useState('All');

  // Sample data (Expanded for visual testing)
  const categories = ['All', 'Electronics', 'Apparel', 'Accessories', 'Wellness'];
  const products = [
    { _id: '1', name: 'Neural Link Watch', price: 299, category: 'Electronics', image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=500&q=80' },
    { _id: '2', name: 'Shemsu Aura Hoodie', price: 85, category: 'Apparel', image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=500&q=80' },
    { _id: '3', name: 'Cyber Pack 01', price: 120, category: 'Accessories', image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=500&q=80' },
    { _id: '4', name: 'Zen Wireless Pods', price: 150, category: 'Electronics', image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=500&q=80' },
  ];

  // Filter Logic
  const filteredProducts = useMemo(() => {
    if (activeCategory === 'All') return products;
    return products.filter(p => p.category === activeCategory);
  }, [activeCategory]);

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
            It looks like you enjoy minimalist tech. Check out our **Electronics** section for curated picks.
          </p>
        </div>
      </aside>

      {/* Product Grid Container */}
      <div className="flex-1">
        <div className="flex justify-between items-center mb-10">
          <p className="text-sm font-bold text-gray-400">
            Showing <span className="text-dark dark:text-white">{filteredProducts.length}</span> Masterpieces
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

        {/* Animated Grid */}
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

        {filteredProducts.length === 0 && (
          <div className="text-center py-40">
            <p className="text-gray-400 italic">No products found in this category yet.</p>
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default Shop;