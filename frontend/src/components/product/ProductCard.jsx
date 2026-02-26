import { motion } from 'framer-motion';
import { ShoppingCart, Heart } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext'; // Import the hook

const ProductCard = ({ product }) => {
  const { addToCart } = useCart(); // Access the function

  return (
    <motion.div 
      whileHover={{ y: -5 }}
      className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden group relative"
    >
      <button className="absolute top-3 right-3 z-10 p-2 bg-white/80 backdrop-blur-md rounded-full text-gray-400 hover:text-red-500 transition-colors">
        <Heart size={18} />
      </button>

      <Link to={`/product/${product._id}`}>
        <div className="aspect-square overflow-hidden bg-gray-100">
          <img 
            src={product.image} 
            alt={product.name} 
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />
        </div>
      </Link>

      <div className="p-4">
        <p className="text-xs text-indigo-600 font-semibold uppercase tracking-wider">{product.category}</p>
        <Link to={`/product/${product._id}`}>
          <h3 className="font-bold text-gray-900 dark:text-white mt-1 group-hover:text-primary transition-colors">
            {product.name}
          </h3>
        </Link>
        
        <div className="flex justify-between items-center mt-4">
          <span className="text-xl font-bold text-gray-900 dark:text-white">${product.price}</span>
          <motion.button 
            whileTap={{ scale: 0.9 }}
            onClick={() => addToCart(product)} // Trigger the context
            className="bg-primary text-white p-2 rounded-lg hover:bg-indigo-700 transition-colors"
          >
            <ShoppingCart size={20} />
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;