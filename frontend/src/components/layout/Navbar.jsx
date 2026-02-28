import { useState } from 'react';
import { Search, ShoppingBag, User, Sparkles, Heart, LogOut, X, Settings } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import { useWishlist } from '../../context/WishlistContext'; // 1. Added Wishlist Hook

const Navbar = ({ onOpenCart }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const navigate = useNavigate();
  
  const { totalItems } = useCart();
  const { userInfo, logout } = useAuth();
  const { wishlistItems } = useWishlist(); // 2. Access Wishlist items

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

  const executeSearch = (term) => {
    setSuggestions([]);
    navigate(`/shop?search=${encodeURIComponent(term || searchQuery)}`);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') executeSearch();
  };

  return (
    <nav className="sticky top-0 z-40 bg-white/80 dark:bg-dark/80 backdrop-blur-md border-b border-gray-100 dark:border-gray-800">
      <div className="container mx-auto px-4 h-20 flex items-center justify-between gap-8">
        
        {/* Logo */}
        <Link to="/" className="text-2xl font-black tracking-tighter text-primary italic uppercase">
          SHEMSU<span className="text-accent">.ሱክ</span>
        </Link>

        {/* AI Smart Search */}
        <div className="flex-1 max-w-2xl relative hidden md:block">
          <div className="relative group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-primary transition-colors" size={18} />
            <input 
              type="text"
              placeholder="Query neural database..."
              className="w-full bg-gray-100 dark:bg-gray-800/50 border border-transparent focus:border-primary/20 rounded-2xl py-3 pl-12 pr-12 transition-all outline-none text-sm font-medium"
              value={searchQuery}
              onChange={handleSearch}
              onKeyDown={handleKeyDown}
            />
            
            {searchQuery && (
              <button 
                onClick={() => {setSearchQuery(''); setSuggestions([]);}}
                className="absolute right-14 top-1/2 -translate-y-1/2 text-gray-400 hover:text-primary transition-colors"
              >
                <X size={14} />
              </button>
            )}

            <div className="absolute right-3 top-1/2 -translate-y-1/2 bg-white dark:bg-gray-700 px-2 py-1 rounded-lg text-[8px] font-black text-gray-400 border border-gray-200 dark:border-gray-600 tracking-tighter uppercase leading-none">
              AI Core
            </div>
          </div>

          <AnimatePresence>
            {suggestions.length > 0 && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className="absolute top-full left-0 right-0 mt-3 bg-white dark:bg-gray-950 shadow-2xl rounded-[2rem] border border-gray-100 dark:border-white/5 overflow-hidden backdrop-blur-xl"
              >
                <div className="p-4 border-b border-gray-50 dark:border-white/5 text-[9px] font-black text-gray-400 uppercase tracking-[0.2em] px-6">
                  Recommended Vectors
                </div>
                {suggestions.map((item, i) => (
                  <button
                    key={i}
                    onClick={() => {
                      setSearchQuery(item);
                      executeSearch(item);
                    }}
                    className="w-full text-left px-6 py-4 text-sm hover:bg-primary/5 flex items-center gap-4 transition-colors group"
                  >
                    <Sparkles size={14} className="text-primary group-hover:scale-125 transition-transform" />
                    <span className="font-bold dark:text-gray-200">{item}</span>
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-3 md:gap-6">
          
          {/* 3. Functional Wishlist Icon with Counter */}
          <Link to="/wishlist" className="relative p-2.5 text-gray-600 dark:text-gray-300 hover:text-primary transition-all hidden sm:block hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full">
            <Heart size={22} fill={wishlistItems.length > 0 ? "currentColor" : "none"} className={wishlistItems.length > 0 ? "text-red-500" : ""} />
            {wishlistItems.length > 0 && (
              <span className="absolute -top-0.5 -right-0.5 bg-red-500 text-white text-[9px] font-black w-4 h-4 rounded-full flex items-center justify-center border-2 border-white dark:border-dark">
                {wishlistItems.length}
              </span>
            )}
          </Link>

          <button 
            onClick={onOpenCart}
            className="relative p-2.5 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-all group"
          >
            <ShoppingBag size={22} className="group-hover:scale-110 transition-transform" />
            <AnimatePresence>
              {totalItems > 0 && (
                <motion.span 
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0 }}
                  key={totalItems}
                  className="absolute -top-0.5 -right-0.5 bg-primary text-white text-[9px] font-black w-4 h-4 rounded-full flex items-center justify-center border-2 border-white dark:border-dark"
                >
                  {totalItems}
                </motion.span>
              )}
            </AnimatePresence>
          </button>

          {/* User Section */}
          {userInfo ? (
            <div className="flex items-center gap-3">
                {userInfo.isAdmin && (
                  <Link 
                    to="/admin/dashboard" 
                    className="p-2.5 text-accent hover:bg-accent/10 rounded-full transition-colors hidden lg:block"
                    title="System Admin"
                  >
                    <Settings size={20} />
                  </Link>
                )}

                <Link to="/profile" className="hidden sm:flex flex-col items-end group">
                    <span className="text-[9px] font-black text-primary uppercase tracking-[0.2em] leading-none mb-1">Authenticated</span>
                    <span className="text-sm font-black leading-none dark:text-white italic">{userInfo.name.split(' ')[0]}</span>
                </Link>

                <button 
                  onClick={logout}
                  className="p-2.5 bg-gray-100 dark:bg-gray-800 rounded-full text-gray-500 hover:text-red-500 transition-colors"
                >
                  <LogOut size={18} />
                </button>
            </div>
          ) : (
            <Link 
              to="/login"
              className="flex items-center gap-2 bg-dark dark:bg-white dark:text-dark text-white px-6 py-2.5 rounded-2xl font-black text-xs uppercase tracking-widest hover:shadow-xl hover:shadow-primary/20 transition-all active:scale-95"
            >
              <User size={16} />
              <span className="hidden sm:inline">Access</span>
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;