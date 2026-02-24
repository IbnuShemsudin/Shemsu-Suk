import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Star, ShieldCheck, Truck, RefreshCw, Plus, Minus, Sparkles } from 'lucide-react';
import ProductCard from '../components/product/ProductCard';

const ProductDetails = () => {
  const { id } = useParams();
  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState('M');

  // Mock Data (To be replaced by API call to /api/products/:id)
  const product = {
    name: "Shemsu Aura Hoodie",
    price: 85,
    rating: 4.8,
    reviews: 124,
    description: "Engineered with intelligent fabric that adapts to your body temperature. The Aura Hoodie combines minimalist aesthetics with maximalist comfort.",
    features: ["Breathable Tech-Cotton", "Oversized Fit", "Hidden AI-Tag", "Eco-friendly dyes"],
    images: ["https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=800&q=80"]
  };

  // Mock AI Recommendations
  const recommendations = [
    { _id: '101', name: 'Neural Joggers', price: 70, category: 'Apparel', image: 'https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&w=400' },
    { _id: '102', name: 'Smart Beanie', price: 35, category: 'Accessories', image: 'https://images.unsplash.com/photo-1576871337622-98d48d1cf531?auto=format&fit=crop&w=400' },
  ];

  return (
    <div className="max-w-7xl mx-auto py-10">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        
        {/* Left: Image Gallery */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-4"
        >
          <div className="aspect-square rounded-3xl overflow-hidden bg-gray-100 dark:bg-gray-800 border border-gray-100 dark:border-gray-700">
            <img src={product.images[0]} alt={product.name} className="w-full h-full object-cover" />
          </div>
          <div className="grid grid-cols-4 gap-4">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="aspect-square rounded-xl bg-gray-200 dark:bg-gray-700 cursor-pointer hover:ring-2 ring-primary transition-all"></div>
            ))}
          </div>
        </motion.div>

        {/* Right: Product Info */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex flex-col"
        >
          <div className="flex items-center gap-2 text-accent font-bold text-sm mb-2">
            <Sparkles size={16} /> AI RECOMMENDED MATCH
          </div>
          <h1 className="text-4xl font-black mb-4">{product.name}</h1>
          
          <div className="flex items-center gap-4 mb-6">
            <div className="flex text-yellow-400"><Star size={18} fill="currentColor" /> <Star size={18} fill="currentColor" /> <Star size={18} fill="currentColor" /> <Star size={18} fill="currentColor" /> <Star size={18} /></div>
            <span className="text-sm text-gray-500 font-medium">({product.reviews} verified reviews)</span>
          </div>

          <p className="text-3xl font-bold text-primary mb-8">${product.price}</p>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-8">{product.description}</p>

          {/* Size Selector */}
          <div className="mb-8">
            <h4 className="font-bold mb-4">Select Size</h4>
            <div className="flex gap-3">
              {['S', 'M', 'L', 'XL'].map(size => (
                <button 
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`w-12 h-12 rounded-xl border-2 font-bold transition-all ${selectedSize === size ? 'border-primary bg-primary/5 text-primary' : 'border-gray-200 dark:border-gray-700 text-gray-400'}`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Quantity and Cart */}
          <div className="flex gap-4 mb-10">
            <div className="flex items-center border-2 border-gray-200 dark:border-gray-700 rounded-2xl px-2">
              <button onClick={() => setQuantity(q => Math.max(1, q-1))} className="p-2"><Minus size={18}/></button>
              <span className="w-12 text-center font-bold">{quantity}</span>
              <button onClick={() => setQuantity(q => q+1)} className="p-2"><Plus size={18}/></button>
            </div>
            <button className="flex-1 bg-dark dark:bg-white dark:text-dark text-white font-bold py-4 rounded-2xl hover:opacity-90 transition-opacity">
              Add to Bag
            </button>
          </div>

          {/* Trust Badges */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 py-8 border-t border-gray-100 dark:border-gray-800">
            <div className="flex items-center gap-3 text-xs font-bold"><Truck size={20} className="text-primary"/> Free Delivery</div>
            <div className="flex items-center gap-3 text-xs font-bold"><ShieldCheck size={20} className="text-primary"/> 2-Year Warranty</div>
            <div className="flex items-center gap-3 text-xs font-bold"><RefreshCw size={20} className="text-primary"/> 30-Day Returns</div>
          </div>
        </motion.div>
      </div>

      {/* AI Recommendations Section */}
      <section className="mt-24">
        <div className="flex flex-col items-center mb-12">
          <h2 className="text-3xl font-black mb-2">Complete The Look</h2>
          <div className="h-1 w-20 bg-accent rounded-full"></div>
          <p className="mt-4 text-gray-500">Our AI thinks these would look great with your selection.</p>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {recommendations.map(item => (
            <ProductCard key={item._id} product={item} />
          ))}
        </div>
      </section>
    </div>
  );
};

export default ProductDetails;