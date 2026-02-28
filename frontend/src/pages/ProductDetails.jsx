import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ShoppingBag, ArrowLeft, Star, ShieldCheck, Truck, Plus, Minus } from 'lucide-react';
import { useCart } from '../context/CartContext'; // Import your Cart Context

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart(); // Destructure the function
  
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [qty, setQty] = useState(1); // Quantity state

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await fetch(`http://localhost:5000/api/products/${id}`);
        const data = await response.json();
        setProduct(data);
      } catch (error) {
        console.error("Error fetching product:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  // Handle Add to Cart
  const handleAddToCart = () => {
    addToCart(product, qty);
    // Optional: Open the cart sidebar automatically or show a success message
  };

  if (loading) return <div className="h-screen flex items-center justify-center font-bold animate-pulse text-primary">Deciphering Product Data...</div>;
  if (!product) return <div className="text-center py-20 font-bold">Product not found in the Neural Net.</div>;

  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }}
      className="max-w-7xl mx-auto py-10 px-4"
    >
      <button 
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-gray-500 hover:text-primary mb-8 transition-colors font-bold text-sm"
      >
        <ArrowLeft size={18} /> Back to Collection
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        {/* Left: Product Image */}
        <motion.div 
          initial={{ x: -50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          className="relative rounded-[3rem] overflow-hidden bg-gray-100 dark:bg-gray-800 aspect-square border border-gray-100 dark:border-white/5"
        >
          <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
          <div className="absolute top-6 left-6 bg-white/80 dark:bg-black/80 backdrop-blur-md px-4 py-2 rounded-2xl text-[10px] font-black uppercase tracking-widest border border-white/20">
            {product.brand}
          </div>
        </motion.div>

        {/* Right: Product Info */}
        <div className="flex flex-col justify-center">
          <div className="flex items-center gap-2 mb-4">
            <span className="bg-primary/10 text-primary px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest">
              {product.category}
            </span>
            <div className="flex items-center gap-1 text-yellow-500 text-sm font-bold">
              <Star size={14} fill="currentColor" /> {product.rating}
            </div>
          </div>

          <h1 className="text-5xl font-black mb-4 leading-tight dark:text-white tracking-tighter">{product.name}</h1>
          <p className="text-3xl font-bold text-primary mb-8">${product.price}</p>
          
          <p className="text-gray-500 dark:text-gray-400 text-lg leading-relaxed mb-10">
            {product.description}
          </p>

          {/* QUANTITY SELECTOR (New) */}
          {product.countInStock > 0 && (
            <div className="flex items-center gap-6 mb-10">
              <span className="text-xs font-black uppercase tracking-widest text-gray-400">Inventory Sync</span>
              <div className="flex items-center gap-4 bg-gray-100 dark:bg-gray-800 p-2 rounded-2xl border border-gray-200 dark:border-white/5">
                <button 
                  onClick={() => setQty(Math.max(1, qty - 1))}
                  className="p-2 hover:bg-white dark:hover:bg-gray-700 rounded-xl transition-all"
                >
                  <Minus size={16} />
                </button>
                <span className="w-8 text-center font-black">{qty}</span>
                <button 
                  onClick={() => setQty(Math.min(product.countInStock, qty + 1))}
                  className="p-2 hover:bg-white dark:hover:bg-gray-700 rounded-xl transition-all"
                >
                  <Plus size={16} />
                </button>
              </div>
            </div>
          )}

          <div className="space-y-6 mb-10 border-y border-gray-100 dark:border-white/5 py-8">
            <div className="flex items-center gap-4 text-sm font-medium dark:text-gray-300">
              <Truck className="text-primary" size={20} />
              <span>Complimentary Neural-Express Shipping (2-3 days)</span>
            </div>
            <div className="flex items-center gap-4 text-sm font-medium dark:text-gray-300">
              <ShieldCheck className="text-primary" size={20} />
              <span>2-Year Shemsu Protection Plan included</span>
            </div>
          </div>

          <div className="flex gap-4">
            <button 
              onClick={handleAddToCart}
              disabled={product.countInStock === 0}
              className={`flex-1 flex items-center justify-center gap-3 py-5 rounded-3xl font-black transition-all ${
                product.countInStock > 0 
                ? 'bg-dark dark:bg-white text-white dark:text-dark hover:shadow-2xl hover:shadow-primary/20 hover:-translate-y-1 active:scale-95' 
                : 'bg-gray-200 cursor-not-allowed text-gray-400'
              }`}
            >
              <ShoppingBag size={20} />
              {product.countInStock > 0 ? 'Initialize Purchase' : 'Out of Stock'}
            </button>
          </div>

          {/* AI Tags Section */}
          <div className="mt-12 flex flex-wrap gap-2">
            {product.aiTags?.map(tag => (
              <span key={tag} className="text-[10px] font-bold text-gray-400 border border-gray-200 dark:border-white/5 px-3 py-1 rounded-lg uppercase tracking-tighter">
                #{tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default ProductDetails;