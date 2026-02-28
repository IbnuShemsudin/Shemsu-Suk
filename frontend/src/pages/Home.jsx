import { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ArrowRight, Zap, Cpu, Shirt, Sparkles, Trophy, ShieldCheck, Truck } from 'lucide-react';
import ProductCard from '../components/product/ProductCard';
import { Link } from 'react-router-dom';

// --- MAGNETIC WRAPPER COMPONENT ---
const MagneticWrapper = ({ children }) => {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springX = useSpring(x, { stiffness: 150, damping: 15 });
  const springY = useSpring(y, { stiffness: 150, damping: 15 });

  const handleMouseMove = (e) => {
    const { clientX, clientY } = e;
    const { height, width, left, top } = ref.current.getBoundingClientRect();
    const middleX = clientX - (left + width / 2);
    const middleY = clientY - (top + height / 2);
    x.set(middleX * 0.35);
    y.set(middleY * 0.35);
  };

  const handleMouseReset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseReset}
      style={{ x: springX, y: springY }}
    >
      {children}
    </motion.div>
  );
};

const Home = () => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const mouseX = useSpring(x, { stiffness: 150, damping: 20 });
  const mouseY = useSpring(y, { stiffness: 150, damping: 20 });

  const rotateX = useTransform(mouseY, [0.5, -0.5], ["10deg", "-10deg"]);
  const rotateY = useTransform(mouseX, [-0.5, 0.5], ["10deg", "-10deg"]);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const featuredProducts = [
    { _id: '1', name: 'Neural Link Watch', price: 299, category: 'Electronics', image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=500&q=80' },
    { _id: '2', name: 'Shemsu Aura Hoodie', price: 85, category: 'Apparel', image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=500&q=80' },
    { _id: '3', name: 'Quantum Earbuds', price: 150, category: 'Electronics', image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=500&q=80' },
    { _id: '4', name: 'Cyber Pack 01', price: 120, category: 'Accessories', image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=500&q=80' },
  ];

  // Added "path" to make buttons functional
  const categories = [
    { name: 'Electronics', icon: <Cpu />, color: 'from-blue-600 to-cyan-500', desc: "Next-gen tech", path: "/shop?category=Electronics" },
    { name: 'Apparel', icon: <Shirt />, color: 'from-emerald-600 to-teal-500', desc: "Modern aesthetics", path: "/shop?category=Apparel" },
    { name: 'Smart Kits', icon: <Sparkles />, color: 'from-purple-600 to-pink-500', desc: "Curated bundles", path: "/shop?category=Accessories" },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 }
  };

  return (
    <div className="space-y-24 pb-20">
      {/* --- HERO SECTION --- */}
      <section 
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="relative h-[90vh] flex items-center rounded-[3rem] overflow-hidden bg-[#050505] border border-white/5 shadow-2xl [perspective:1500px]"
      >
        <div className="absolute inset-0 z-0">
          <motion.div animate={{ scale: [1, 1.2, 1], x: [0, 30, 0], y: [0, -20, 0] }} transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }} className="absolute top-[-10%] left-[-5%] w-[50%] h-[50%] bg-primary/30 rounded-full blur-[120px]" />
          <motion.div animate={{ scale: [1, 1.3, 1], x: [0, -40, 0], y: [0, 40, 0] }} transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }} className="absolute bottom-[-10%] right-[-5%] w-[50%] h-[50%] bg-accent/20 rounded-full blur-[120px]" />
          <div className="absolute inset-0 opacity-[0.15]" style={{ backgroundImage: `linear-gradient(to right, #333 1px, transparent 1px), linear-gradient(to bottom, #333 1px, transparent 1px)`, backgroundSize: '60px 60px', transform: 'perspective(1000px) rotateX(60deg) translateY(100px) translateZ(-200px)' }} />
        </div>
        
        <motion.div style={{ rotateX, rotateY }} className="relative px-8 md:px-20 z-10 w-full grid grid-cols-1 lg:grid-cols-2 items-center gap-16 [transform-style:preserve-3d]">
          <motion.div initial={{ opacity: 0, x: -100 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 1, ease: "circOut" }} style={{ transform: "translateZ(50px)" }}>
            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-primary/20 to-accent/20 backdrop-blur-md px-4 py-2 rounded-full text-[11px] font-black tracking-[0.3em] text-white mb-8 border border-white/10">
              <Sparkles size={14} className="text-accent animate-pulse" />
              NEURAL COMMERCE V.2
            </div>
            <h1 className="text-7xl md:text-[9rem] font-black leading-[0.8] tracking-tighter text-white">THINK <br /> <span className="text-transparent bg-clip-text bg-gradient-to-b from-white via-gray-400 to-gray-600">FUTURE.</span></h1>
            <p className="mt-10 text-xl text-gray-400 max-w-md leading-relaxed font-light italic border-l-2 border-primary/50 pl-6">Shemsu Suk blends <span className="text-white font-medium">Generative AI</span> with luxury retail.</p>
            <div className="mt-12">
              <MagneticWrapper>
                <Link to="/shop" className="relative group bg-white text-black px-12 py-6 rounded-2xl font-black flex items-center gap-3 transition-all hover:bg-primary hover:text-white shadow-[0_20px_50px_rgba(255,255,255,0.1)] w-fit">
                  ENTER SHOP
                  <ArrowRight size={22} className="group-hover:translate-x-2 transition-transform" />
                </Link>
              </MagneticWrapper>
            </div>
          </motion.div>
          {/* Right Hero Content remains same... */}
          <div className="hidden lg:flex relative justify-center items-center h-[500px] [transform-style:preserve-3d]">
            <motion.div style={{ transform: "translateZ(100px)" }} animate={{ y: [0, -20, 0], rotateZ: [-2, 2, -2] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }} className="relative z-20 w-80 h-[450px] bg-gradient-to-b from-white/10 to-transparent backdrop-blur-3xl rounded-[3rem] border border-white/20 p-8 shadow-[0_50px_100px_rgba(0,0,0,0.5)] flex flex-col justify-end overflow-hidden">
               <div className="relative z-10 text-white">
                <p className="text-accent font-black text-xs tracking-widest mb-2">NEW ARRIVAL</p>
                <h2 className="text-3xl font-bold leading-tight">Aura <br/>Neural Watch</h2>
                <div className="mt-4 h-1 w-20 bg-primary rounded-full" />
              </div>
            </motion.div>
            <div className="absolute inset-0 flex items-center justify-center -z-10" style={{ transform: "translateZ(-50px)" }}>
               <h3 className="text-[25rem] font-black text-white/[0.03] select-none tracking-tighter">SUK</h3>
            </div>
          </div>
        </motion.div>
      </section>

      {/* --- TRUST BADGES --- */}
      <section className="px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 py-12 border-y border-gray-100 dark:border-gray-800">
          {[{ icon: <ShieldCheck />, label: "Secure Neural Pay" }, { icon: <Trophy />, label: "Premium Curation" }, { icon: <Truck />, label: "Swift Delivery" }, { icon: <Zap />, label: "AI Recommendations" }].map((item, i) => (
            <div key={i} className="flex items-center justify-center gap-3 text-gray-500 dark:text-gray-400">
              <span className="text-primary">{item.icon}</span>
              <span className="text-xs font-bold uppercase tracking-widest">{item.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* --- FEATURED CATEGORIES (NOW FUNCTIONAL) --- */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-8 px-4">
        {categories.map((cat) => (
          <Link key={cat.name} to={cat.path}>
            <motion.div 
              whileHover={{ y: -10 }}
              className="group relative p-10 rounded-[2.5rem] bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 overflow-hidden cursor-pointer"
            >
              <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${cat.color} opacity-[0.03] group-hover:opacity-10 transition-opacity rounded-bl-[5rem]`} />
              <div className="relative z-10">
                <div className={`w-14 h-14 bg-gradient-to-br ${cat.color} text-white rounded-2xl flex items-center justify-center mb-6 shadow-lg`}>
                  {cat.icon}
                </div>
                <h3 className="text-3xl font-black tracking-tight text-dark dark:text-white">{cat.name}</h3>
                <p className="text-gray-500 font-medium mt-2">{cat.desc}</p>
                <div className="mt-6 flex items-center gap-2 text-primary font-bold text-sm opacity-0 group-hover:opacity-100 transition-all translate-x-[-10px] group-hover:translate-x-0">
                  Explore <ArrowRight size={16} />
                </div>
              </div>
            </motion.div>
          </Link>
        ))}
      </section>

      {/* --- RECOMMENDED SECTION --- */}
      <section className="px-4">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div>
            <div className="flex items-center gap-2 mb-4">
               <span className="w-12 h-[2px] bg-primary"></span>
               <span className="text-primary font-bold text-xs uppercase tracking-[0.3em]">Based on activity</span>
            </div>
            <h2 className="text-5xl font-black tracking-tighter text-dark dark:text-white">Recommended <span className="text-gray-300 dark:text-gray-700">For You</span></h2>
          </div>
          <Link to="/shop" className="group bg-gray-100 dark:bg-gray-800 px-6 py-3 rounded-xl text-dark dark:text-white font-bold text-sm hover:bg-primary hover:text-white transition-all flex items-center gap-2">
            View All Collection <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
        <motion.div variants={containerVariants} initial="hidden" whileInView="visible" viewport={{ once: true }} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
           {featuredProducts.map(product => (
             <motion.div variants={itemVariants} key={product._id}>
                <ProductCard product={product} />
             </motion.div>
           ))}
        </motion.div>
      </section>

      {/* --- NEWSLETTER --- */}
      <section className="px-4">
        <div className="bg-primary rounded-[3rem] p-12 md:p-20 text-center relative overflow-hidden">
          <h2 className="text-4xl md:text-6xl font-black text-white mb-6">Join the Neural Network.</h2>
          <p className="text-indigo-100 max-w-xl mx-auto mb-10 font-medium">Subscribe for AI-curated drops.</p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input type="email" placeholder="Enter your email" className="flex-1 px-6 py-4 rounded-2xl outline-none" />
            <button className="bg-[#0a0a0a] text-white px-8 py-4 rounded-2xl font-black hover:scale-105 transition-transform">Join Now</button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;