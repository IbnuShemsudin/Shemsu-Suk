import { useState } from 'react';
import { Search, ShoppingBag, User, Sparkles, Heart } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';

const Navbar = ({ onOpenCart }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const navigate = useNavigate();

  const handleSearch = (e) => {
    const val = e.target.value;
    setSearchQuery(val);
    // Mocking AI typo correction and suggestion
    if (val.toLowerCase().includes('hood')) {
      setSuggestions(['Aura Hoodie', 'Tech Fleece Hoodie', 'Cotton Blend Hoodie']);
    } else if (val.length > 2) {
      setSuggestions(['New Arrivals', 'Smart Watches', 'AI Curated Sets']);
    } else {
      setSuggestions([]);
    }
  };

  return (
    <nav className="sticky top-0 z-40 bg-white/80 dark:bg-dark/80 backdrop-blur-md border-b border-gray-100 dark:border-gray-800">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between gap-8">
        
        {/* Logo */}
        <Link to="/" className="text-2xl font-black tracking-tighter text-primary">
          SHEMSU<span className="text-accent">.ሱክ</span>
        </Link>

        {/* AI Smart Search */}
        <div className="flex-1 max-w-2xl relative hidden md:block">
          <div className="relative group">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-primary transition-colors" size={18} />
            <input 
              type="text"
              placeholder="Search with AI magic..."
              className="w-full bg-gray-100 dark:bg-gray-800 border-none rounded-full py-2 pl-10 pr-4 focus:ring-2 focus:ring-primary/20 transition-all outline-none text-sm"
              value={searchQuery}
              onChange={handleSearch}
            />
            <div className="absolute right-3 top-1/2 -translate-y-1/2 bg-white dark:bg-gray-700 px-2 py-0.5 rounded text-[10px] font-bold text-gray-400 border border-gray-200">
              AI ACTIVE
            </div>
          </div>

          <AnimatePresence>
            {suggestions.length > 0 && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className="absolute top-full mt-2 w-full bg-white dark:bg-gray-900 rounded-2xl shadow-2xl border border-gray-100 dark:border-gray-800 p-2 overflow-hidden"
              >
                {suggestions.map((item, i) => (
                  <button 
                    key={i} 
                    onClick={() => { navigate('/shop'); setSuggestions([]); }}
                    className="w-full text-left px-4 py-3 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-xl flex items-center gap-3 text-sm transition-colors"
                  >
                    <Sparkles size={14} className="text-accent" />
                    {item}
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2 md:gap-6">
          <Link to="/wishlist" className="p-2 text-gray-600 dark:text-gray-300 hover:text-primary transition-colors hidden sm:block">
            <Heart size={22} />
          </Link>

          <button 
            onClick={onOpenCart}
            className="relative p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors"
          >
            <ShoppingBag size={22} />
            <span className="absolute top-1 right-1 bg-primary text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
              1
            </span>
          </button>

          <Link 
            to="/login"
            className="flex items-center gap-2 bg-dark dark:bg-white dark:text-dark text-white px-5 py-2 rounded-full font-bold text-sm hover:scale-105 transition-transform"
          >
            <User size={18} />
            <span className="hidden sm:inline">Login</span>
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;