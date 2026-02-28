import { motion } from 'framer-motion';
import { Facebook, Instagram, Twitter, Github, Mail, Sparkles, Send } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white dark:bg-gray-950 border-t border-gray-100 dark:border-white/5 pt-24 pb-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
          
          {/* Brand Column */}
          <div className="space-y-8">
            <Link to="/" className="text-3xl font-black tracking-tighter text-primary italic uppercase">
              SHEMSU<span className="text-accent">.ሱክ</span>
            </Link>
            <p className="text-gray-500 dark:text-gray-400 leading-relaxed text-sm font-medium">
              Architecting the next generation of commerce. Our neural engine curates assets tailored to your digital and physical identity.
            </p>
            <div className="flex gap-4">
              {[
                { Icon: Facebook, label: "Facebook" },
                { Icon: Instagram, label: "Instagram" },
                { Icon: Twitter, label: "Twitter" },
                { Icon: Github, label: "Github" }
              ].map(({ Icon, label }, i) => (
                <motion.a
                  key={i}
                  href="#"
                  aria-label={label}
                  whileHover={{ y: -5, scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  className="p-3 bg-gray-50 dark:bg-white/5 rounded-2xl text-gray-400 hover:text-primary hover:bg-primary/5 transition-all border border-transparent hover:border-primary/10"
                >
                  <Icon size={20} />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 mb-8 italic">Navigation</h4>
            <ul className="space-y-4 text-sm font-bold">
              <li><Link to="/shop" className="text-gray-600 dark:text-gray-400 hover:text-primary transition-colors">Digital Shop</Link></li>
              <li><Link to="/wishlist" className="text-gray-600 dark:text-gray-400 hover:text-primary transition-colors">Saved Nodes</Link></li>
              <li><Link to="/profile" className="text-gray-600 dark:text-gray-400 hover:text-primary transition-colors">Neural Profile</Link></li>
              <li><Link to="/collections" className="text-gray-600 dark:text-gray-400 hover:text-primary transition-colors">Seasonal Drops</Link></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 mb-8 italic">Protocol</h4>
            <ul className="space-y-4 text-sm font-bold">
              <li><Link to="/shipping" className="text-gray-600 dark:text-gray-400 hover:text-primary transition-colors">Shipping Logistics</Link></li>
              <li><Link to="/returns" className="text-gray-600 dark:text-gray-400 hover:text-primary transition-colors">Return Auth</Link></li>
              <li><Link to="/track" className="text-gray-600 dark:text-gray-400 hover:text-primary transition-colors">Asset Tracking</Link></li>
              <li><Link to="/faq" className="text-gray-600 dark:text-gray-400 hover:text-primary transition-colors">Knowledge Base</Link></li>
            </ul>
          </div>

          {/* AI Newsletter */}
          <div className="bg-primary/5 dark:bg-white/[0.02] p-8 rounded-[2.5rem] border border-primary/10 relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <Sparkles size={40} className="text-primary" />
            </div>
            
            <h4 className="font-black text-gray-900 dark:text-white mb-3 flex items-center gap-2 uppercase italic tracking-tighter">
              Smart Updates
            </h4>
            <p className="text-[11px] text-gray-500 dark:text-gray-400 mb-6 font-medium leading-relaxed">
              Sync your inbox with our AI to receive price-drop alerts and limited-access drops.
            </p>
            <div className="relative">
              <input 
                type="email" 
                placeholder="Secure email link..." 
                className="w-full bg-white dark:bg-gray-900 border border-gray-100 dark:border-white/5 rounded-2xl py-4 px-5 pr-14 text-xs font-bold focus:ring-2 focus:ring-primary/20 outline-none transition-all"
              />
              <button className="absolute right-2 top-1/2 -translate-y-1/2 bg-dark dark:bg-white text-white dark:text-dark p-2.5 rounded-xl hover:scale-110 transition-transform active:scale-95 shadow-lg">
                <Send size={16} />
              </button>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-10 border-t border-gray-100 dark:border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] font-black uppercase tracking-widest text-gray-400">
          <p>© {currentYear} Shemsu-Suk Core. Distributed by Neural Labs.</p>
          <div className="flex gap-10">
            <a href="#" className="hover:text-primary transition-colors">Privacy</a>
            <a href="#" className="hover:text-primary transition-colors">Terms</a>
            <a href="#" className="hover:text-primary transition-colors">Status</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;