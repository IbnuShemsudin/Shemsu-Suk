import { useState } from 'react';
import { Search, ShoppingBag, User, Sparkles, Heart, LogOut } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext'; // 1. Import Auth Hook

const Navbar = ({ onOpenCart }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const navigate = useNavigate();
  
  const { totalItems } = useCart();
  const { userInfo, logout } = useAuth(); // 2. Destructure Auth state

  const handleSearch = (e) => {
    const val = e.target.value;
    setSearchQuery(val);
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

        {/* AI Smart Search (Unchanged) */}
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
          {/* ... suggestions dropdown logic ... */}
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
            <AnimatePresence>
              {totalItems > 0 && (
                <motion.span 
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0 }}
                  key={totalItems}
                  className="absolute top-1 right-1 bg-primary text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold"
                >
                  {totalItems}
                </motion.span>
              )}
            </AnimatePresence>
          </button>

          {/* 3. Conditional Rendering for User */}
          {userInfo ? (
            <div className="flex items-center gap-4">
               <div className="hidden sm:flex flex-col items-end">
                  <span className="text-[10px] font-black text-primary uppercase tracking-widest leading-none">Neural Profile</span>
                  <span className="text-sm font-bold leading-none mt-1">{userInfo.name.split(' ')[0]}</span>
               </div>
               <button 
                 onClick={logout}
                 className="p-2 bg-gray-100 dark:bg-gray-800 rounded-full text-gray-500 hover:text-red-500 transition-colors"
                 title="Logout"
               >
                 <LogOut size={18} />
               </button>
            </div>
          ) : (
            <Link 
              to="/login"
              className="flex items-center gap-2 bg-dark dark:bg-white dark:text-dark text-white px-5 py-2 rounded-full font-bold text-sm hover:scale-105 transition-transform"
            >
              <User size={18} />
              <span className="hidden sm:inline">Login</span>
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;