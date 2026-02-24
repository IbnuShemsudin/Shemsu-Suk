import { motion } from 'framer-motion';
import { Heart, ShoppingBag } from 'lucide-react';
import { Link } from 'react-router-dom';

const Wishlist = () => {
  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      exit={{ opacity: 0 }}
      className="py-10"
    >
      <div className="flex items-center gap-4 mb-10">
        <div className="p-4 bg-red-50 dark:bg-red-900/20 text-red-500 rounded-2xl">
          <Heart size={32} fill="currentColor" />
        </div>
        <div>
          <h1 className="text-4xl font-black">My Wishlist</h1>
          <p className="text-gray-500 font-medium">Items you've saved for later.</p>
        </div>
      </div>

      {/* Placeholder for items */}
      <div className="flex flex-col items-center justify-center py-20 border-2 border-dashed border-gray-100 dark:border-gray-800 rounded-[2.5rem]">
        <div className="bg-gray-50 dark:bg-gray-800 p-6 rounded-full mb-6 text-gray-400">
           <ShoppingBag size={48} />
        </div>
        <h3 className="text-xl font-bold mb-2">Your wishlist is empty</h3>
        <p className="text-gray-500 mb-8">Add items you love to see them here.</p>
        <Link to="/shop" className="bg-primary text-white px-8 py-3 rounded-xl font-bold">
          Start Exploring
        </Link>
      </div>
    </motion.div>
  );
};

// THIS IS THE MISSING LINE:
export default Wishlist;