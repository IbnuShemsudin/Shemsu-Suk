import { useState, useEffect, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import ProductCard from '../components/product/ProductCard';
import { SlidersHorizontal, Sparkles, Loader2, Search, X } from 'lucide-react';

const Shop = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [sortBy, setSortBy] = useState('Curated (AI)');
  const [searchTerm, setSearchTerm] = useState('');
  
  const [searchParams, setSearchParams] = useSearchParams();
  const activeCategory = searchParams.get('category') || 'All';
  const urlSearchQuery = searchParams.get('search') || ''; // Get search from URL

  const categories = ['All', 'Electronics', 'Apparel', 'Accessories', 'Wellness'];

  // Sync internal searchTerm with URL search query (from Navbar)
  useEffect(() => {
    if (urlSearchQuery) {
      setSearchTerm(urlSearchQuery);
    }
  }, [urlSearchQuery]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const response = await fetch('http://127.0.0.1:5000/api/products');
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

  // --- TRIPLE THREAT: SEARCH, FILTER & SORT ---
  const finalProducts = useMemo(() => {
    // 1. First, Search by name OR category OR AI tags
    let result = products.filter(p => 
      p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.brand?.toLowerCase().includes(searchTerm.toLowerCase())
    );

    // 2. Next, Filter by Category (Sidebar)
    if (activeCategory !== 'All') {
      result = result.filter(p => p.category === activeCategory);
    }

    // 3. Finally, Apply Sorting
    const sorted = [...result];
    switch (sortBy) {
      case 'Price: Low to High':
        sorted.sort((a, b) => a.price - b.price);
        break;
      case 'Price: High to Low':
        sorted.sort((a, b) => b.price - a.price);
        break;
      default:
        // Default "Curated" sort could be based on rating or newest
        sorted.sort((a, b) => b.rating - a.rating);
        break;
    }

    return sorted;
  }, [activeCategory, products, sortBy, searchTerm]);

  const handleCategoryClick = (cat) => {
    if (cat === 'All') setSearchParams({});
    else setSearchParams({ category: cat });
  };

  const clearAll = () => {
    setSearchTerm('');
    setSearchParams({});
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      className="px-4 md:px-20 pt-32 pb-20 min-h-screen"
    >
      {/* --- SEARCH BAR SECTION --- */}
      <div className="relative max-w-2xl mx-auto mb-16">
        <div className="relative group">
          <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-primary transition-colors" size={20} />
          <input 
            type="text"
            placeholder="Search the Shemsu collection..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-gray-100 dark:bg-white/5 border border-white/10 py-5 pl-16 pr-14 rounded-full outline-none focus:ring-2 focus:ring-primary/50 text-dark dark:text-white font-medium transition-all"
          />
          {searchTerm && (
            <button 
              onClick={() => setSearchTerm('')}
              className="absolute right-6 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white transition-colors"
            >
              <X size={18} />
            </button>
          )}
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-12">
        {/* Sidebar */}
        <aside className="w-full md:w-64 space-y-8">
          <div>
            <h3 className="text-xl font-black mb-6 flex items-center gap-2 tracking-tighter uppercase italic">
              <SlidersHorizontal size={20} className="text-primary"/> Filters
            </h3>
            <div className="space-y-1">
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => handleCategoryClick(cat)}
                  className={`w-full text-left px-4 py-3 rounded-2xl text-sm font-bold transition-all duration-300 ${
                    activeCategory === cat 
                    ? 'bg-primary text-white shadow-lg shadow-primary/20' 
                    : 'text-gray-500 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* AI Insight Box (Visual Flavor) */}
          <div className="p-6 bg-gradient-to-br from-primary/20 to-accent/10 rounded-[2rem] border border-white/5">
             <Sparkles size={20} className="text-accent mb-3" />
             <p className="text-xs font-bold leading-relaxed opacity-80 uppercase tracking-wider">AI Insight</p>
             <p className="text-[10px] mt-1 text-gray-400">Filtering through {products.length} nodes to find your optimal match.</p>
          </div>
        </aside>

        {/* Product Area */}
        <div className="flex-1">
          <div className="flex justify-between items-center mb-10">
            <p className="text-sm font-bold text-gray-400 uppercase tracking-widest">
              {loading ? 'Initializing...' : `Detected Assets: ${finalProducts.length}`}
            </p>
            
            <div className="flex items-center gap-4">
                <span className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Sequence:</span>
                <select 
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="bg-transparent border-none font-bold text-sm outline-none cursor-pointer dark:text-white"
                >
                  <option value="Curated (AI)" className="bg-gray-900">Curated (AI)</option>
                  <option value="Price: Low to High" className="bg-gray-900">Price: Low to High</option>
                  <option value="Price: High to Low" className="bg-gray-900">Price: High to Low</option>
                </select>
            </div>
          </div>

          {loading ? (
            <div className="flex flex-col items-center justify-center py-40">
              <Loader2 className="animate-spin text-primary mb-4" size={40} />
              <p className="font-bold text-gray-400 animate-pulse tracking-[0.2em] uppercase text-xs">Syncing Neural Net...</p>
            </div>
          ) : (
            <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              <AnimatePresence mode="popLayout">
                {finalProducts.map(product => (
                  <motion.div
                    key={product._id}
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.2 }}
                  >
                    <ProductCard product={product} />
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          )}

          {!loading && finalProducts.length === 0 && (
            <div className="text-center py-40">
              <Sparkles className="mx-auto text-primary/40 mb-4" size={48} />
              <p className="text-gray-500 italic font-medium">"No matches in this neural sector."</p>
              <button 
                onClick={clearAll} 
                className="mt-6 bg-white/5 px-8 py-3 rounded-full text-primary font-black text-xs uppercase tracking-widest hover:bg-primary hover:text-white transition-all border border-primary/20"
              >
                Reset All Parameters
              </button>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default Shop;