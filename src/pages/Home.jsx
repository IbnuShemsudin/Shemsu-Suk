import { motion } from 'framer-motion';
import { ArrowRight, Zap, Cpu, Shirt, Sparkles } from 'lucide-react';
import ProductCard from '../components/product/ProductCard';
import { Link } from 'react-router-dom';

const Home = () => {
  // Mock data for initial frontend rendering
  const featuredProducts = [
    { _id: '1', name: 'Neural Link Watch', price: 299, category: 'Electronics', image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=500&q=80' },
    { _id: '2', name: 'Shemsu Aura Hoodie', price: 85, category: 'Apparel', image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=500&q=80' },
    { _id: '3', name: 'Quantum Earbuds', price: 150, category: 'Electronics', image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=500&q=80' },
    { _id: '4', name: 'Cyber Pack 01', price: 120, category: 'Accessories', image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=500&q=80' },
  ];

  return (
    <div className="space-y-24 pb-20">
      {/* Hero Section (Your existing code with corrected Links) */}
      <section className="relative h-[80vh] flex items-center rounded-[2rem] overflow-hidden bg-gradient-to-br from-primary/10 via-white to-accent/10 dark:from-primary/20 dark:via-dark dark:to-accent/20 border border-gray-100 dark:border-gray-800">
        <div className="absolute inset-0 opacity-20 dark:opacity-40" 
             style={{ backgroundImage: `radial-gradient(circle at 2px 2px, gray 1px, transparent 0)`, backgroundSize: '40px 40px' }}>
        </div>
        
        <div className="relative px-8 md:px-16 max-w-3xl">
          <motion.div initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }}>
            <span className="inline-flex items-center gap-2 bg-white dark:bg-gray-800 px-3 py-1 rounded-full text-xs font-bold text-primary mb-6 shadow-sm border border-gray-100 dark:border-gray-700">
              <Zap size={14} fill="currentColor" />
              AI-POWERED SHOPPING EXPERIENCE
            </span>
            <h1 className="text-6xl md:text-7xl font-black leading-tight tracking-tight">
              Elevate Your <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Lifestyle.</span>
            </h1>
            <p className="mt-6 text-lg text-gray-500 dark:text-gray-400 max-w-lg leading-relaxed font-medium">
              Shemsu uses advanced neural networks to curate products specifically for your taste.
            </p>
            <div className="mt-10 flex gap-4">
              <Link to="/shop" className="bg-primary hover:bg-indigo-700 text-white px-8 py-4 rounded-2xl font-bold flex items-center gap-2 transition-all shadow-lg shadow-primary/20 hover:-translate-y-1">
                Explore Shop <ArrowRight size={20} />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Featured Categories */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { name: 'Electronics', icon: <Cpu />, color: 'bg-blue-500' },
          { name: 'Apparel', icon: <Shirt />, color: 'bg-emerald-500' },
          { name: 'Smart Kits', icon: <Sparkles />, color: 'bg-purple-500' },
        ].map((cat) => (
          <motion.div 
            whileHover={{ scale: 1.02 }}
            key={cat.name} 
            className="p-8 rounded-3xl bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 flex items-center justify-between group cursor-pointer"
          >
            <div>
              <h3 className="text-2xl font-black">{cat.name}</h3>
              <p className="text-gray-500 text-sm mt-1">Browse Collection</p>
            </div>
            <div className={`${cat.color} text-white p-4 rounded-2xl`}>
              {cat.icon}
            </div>
          </motion.div>
        ))}
      </section>

      {/* Recommended Section */}
      <section>
        <div className="flex justify-between items-end mb-10">
          <div>
            <h2 className="text-4xl font-black tracking-tight">Recommended for You</h2>
            <p className="text-gray-500 mt-2 font-medium">Our AI curates these based on your recent activity.</p>
          </div>
          <Link to="/shop" className="text-primary font-bold text-sm hover:underline flex items-center gap-2">
            View all <ArrowRight size={16} />
          </Link>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
           {featuredProducts.map(product => (
             <ProductCard key={product._id} product={product} />
           ))}
        </div>
      </section>
    </div>
  );
};

export default Home;