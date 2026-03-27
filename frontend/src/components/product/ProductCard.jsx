import { motion } from 'framer-motion';
import { ShoppingCart, Heart, Eye } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();
  const { toggleWishlist, isWishlisted } = useWishlist();

  const active = isWishlisted(product?._id);

  // Handle Image URL (Backend + Local fallback)
  const imageUrl =
    product?.image?.startsWith("http")
      ? product.image
      : `${import.meta.env.VITE_BACKEND_URL || "http://127.0.0.1:5000"}${product?.image}`;

  return (
    <motion.div
      whileHover={{ y: -8 }}
      className="bg-white dark:bg-gray-900 rounded-[2rem] shadow-sm border border-gray-100 dark:border-white/5 overflow-hidden group relative transition-all duration-300 hover:shadow-2xl hover:shadow-primary/10"
    >
      {/* Wishlist Button */}
      <button
        onClick={() => toggleWishlist(product)}
        className={`absolute top-4 right-4 z-20 p-3 backdrop-blur-xl rounded-2xl transition-all active:scale-90 border 
          ${
            active
              ? "bg-red-500 text-white border-red-400 shadow-lg shadow-red-500/20"
              : "bg-white/80 dark:bg-black/20 text-gray-400 border-white/20 hover:text-red-500"
          }`}
      >
        <Heart size={18} fill={active ? "currentColor" : "none"} />
      </button>

      {/* Image Section */}
      <Link
        to={`/product/${product?._id}`}
        className="block relative aspect-[4/5] overflow-hidden bg-gray-100 dark:bg-gray-800"
      >
        <img
          src={imageUrl}
          alt={product?.name}
          onError={(e) => {
            e.target.src = "/placeholder.png";
          }}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
        />

        {/* Hover Overlay */}
        <div className="absolute inset-0 bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
          <div className="bg-white/90 dark:bg-black/90 backdrop-blur-md px-6 py-3 rounded-2xl flex items-center gap-2 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
            <Eye size={16} className="text-primary" />
            <span className="text-[10px] font-black uppercase tracking-[0.2em]">
              View Product
            </span>
          </div>
        </div>
      </Link>

      {/* Content Section */}
      <div className="p-6">
        <div className="flex justify-between items-start mb-2">
          <p className="text-[10px] text-primary font-black uppercase tracking-[0.2em] opacity-80">
            {product?.category || "General"}
          </p>

          {product?.countInStock < 5 && product?.countInStock > 0 && (
            <span className="text-[8px] font-black bg-red-500/10 text-red-500 px-2 py-0.5 rounded-full uppercase">
              Low Stock
            </span>
          )}

          {product?.countInStock === 0 && (
            <span className="text-[8px] font-black bg-gray-500/10 text-gray-500 px-2 py-0.5 rounded-full uppercase">
              Out of Stock
            </span>
          )}
        </div>

        <Link to={`/product/${product?._id}`}>
          <h3 className="font-black text-gray-900 dark:text-white text-lg leading-tight tracking-tighter uppercase italic group-hover:text-primary transition-colors">
            {product?.name}
          </h3>
        </Link>

        {/* Price + Cart */}
        <div className="flex justify-between items-center mt-6">
          <div className="flex flex-col">
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
              Price
            </span>

            <span className="text-2xl font-black text-gray-900 dark:text-white tracking-tighter">
              ${product?.price ? product.price.toFixed(2) : "0.00"}
            </span>
          </div>

          <motion.button
            whileTap={{ scale: 0.9 }}
            whileHover={{ scale: 1.05 }}
            disabled={product?.countInStock === 0}
            onClick={() => addToCart(product, 1)}
            className={`p-4 rounded-2xl shadow-lg transition-all flex items-center justify-center
              ${
                product?.countInStock === 0
                  ? "bg-gray-400 cursor-not-allowed"
                  : "bg-dark dark:bg-white text-white dark:text-dark hover:shadow-primary/20"
              }`}
          >
            <ShoppingCart size={20} strokeWidth={2.5} />
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;