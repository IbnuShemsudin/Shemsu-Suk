import { motion, AnimatePresence } from 'framer-motion';
import { Heart, ShoppingBag, Trash2, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useWishlist } from '../context/WishlistContext'; // Assuming you'll create this
import ProductCard from '../components/product/ProductCard';

const Wishlist = () => {
  const { wishlistItems, removeFromWishlist, clearWishlist } = useWishlist();

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }} 
      animate={{ opacity: 1, y: 0 }} 
      exit={{ opacity: 0 }}
      className="max-w-7xl mx-auto py-20 px-4 min-h-screen"
    >
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-16">
        <div className="flex items-center gap-6">
          <div className="p-5 bg-red-500/10 text-red-500 rounded-[2rem] border border-red-500/20 shadow-lg shadow-red-500/5">
            <Heart size={40} fill="currentColor" />
          </div>
          <div>
            <h1 className="text-5xl font-black tracking-tighter uppercase italic">Saved Assets</h1>
            <p className="text-gray-500 font-black uppercase tracking-widest text-[10px] mt-1 italic">
              Reserved for future acquisition • {wishlistItems.length} Nodes
            </p>
          </div>
        </div>

        {wishlistItems.length > 0 && (
          <button 
            onClick={clearWishlist}
            className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-gray-400 hover:text-red-500 transition-colors"
          >
            <Trash2 size={14} /> Clear Archive
          </button>
        )}
      </div>

      <AnimatePresence mode="popLayout">
        {wishlistItems.length > 0 ? (
          <motion.div 
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
          >
            {wishlistItems.map((product) => (
              <motion.div
                key={product._id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="relative"
              >
                {/* Custom Remove Button for Wishlist View */}
                <button 
                  onClick={() => removeFromWishlist(product._id)}
                  className="absolute top-4 left-4 z-30 p-2 bg-black/50 text-white backdrop-blur-md rounded-xl hover:bg-red-500 transition-colors"
                >
                  <Trash2 size={16} />
                </button>
                
                <ProductCard product={product} />
              </motion.div>
            ))}
          </motion.div>
        ) : (
          /* Neural Empty State */
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col items-center justify-center py-32 border border-gray-100 dark:border-white/5 rounded-[3rem] bg-gray-50/50 dark:bg-white/5"
          >
            <div className="relative mb-8">
               <div className="absolute inset-0 bg-primary/20 blur-3xl rounded-full" />
               <div className="relative bg-white dark:bg-gray-900 p-8 rounded-full text-gray-300 border border-gray-100 dark:border-white/10">
                  <ShoppingBag size={64} strokeWidth={1} />
               </div>
            </div>
            <h3 className="text-2xl font-black uppercase italic tracking-tighter mb-2">Registry Offline</h3>
            <p className="text-gray-500 font-medium mb-10 max-w-xs text-center">No assets have been flagged for monitoring yet.</p>
            
            <Link 
              to="/shop" 
              className="group flex items-center gap-3 bg-dark dark:bg-white text-white dark:text-dark px-10 py-4 rounded-2xl font-black uppercase tracking-widest text-xs hover:shadow-2xl hover:shadow-primary/20 transition-all active:scale-95"
            >
              Scan Collection <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default Wishlist;