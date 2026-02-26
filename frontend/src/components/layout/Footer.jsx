import { motion } from 'framer-motion';
import { Facebook, Instagram, Twitter, Github, Mail, Sparkles, Send } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white dark:bg-gray-950 border-t border-gray-100 dark:border-gray-900 pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Brand Column */}
          <div className="space-y-6">
            <div className="text-2xl font-black tracking-tighter text-primary">
              SHEMSU<span className="text-accent">.</span>
            </div>
            <p className="text-gray-500 dark:text-gray-400 leading-relaxed text-sm">
              The future of e-commerce is personal. Shemsu leverages neural networks to bring you a curated shopping experience tailored to your unique style.
            </p>
            <div className="flex gap-4">
              {[Facebook, Instagram, Twitter, Github].map((Icon, i) => (
                <motion.a
                  key={i}
                  href="#"
                  whileHover={{ y: -3, color: 'var(--color-primary)' }}
                  className="p-2 bg-gray-100 dark:bg-gray-800 rounded-lg text-gray-400 transition-colors"
                >
                  <Icon size={18} />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-gray-900 dark:text-white mb-6">Explore</h4>
            <ul className="space-y-4 text-sm text-gray-500 dark:text-gray-400">
              <li><a href="/shop" className="hover:text-primary transition-colors">All Products</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Featured Drops</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">AI Collections</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Sustainability</a></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-bold text-gray-900 dark:text-white mb-6">Support</h4>
            <ul className="space-y-4 text-sm text-gray-500 dark:text-gray-400">
              <li><a href="#" className="hover:text-primary transition-colors">Shipping Policy</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Returns & Exchanges</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Track Order</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">FAQs</a></li>
            </ul>
          </div>

          {/* AI Newsletter */}
          <div className="bg-primary/5 dark:bg-primary/10 p-6 rounded-3xl border border-primary/10">
            <h4 className="font-bold text-gray-900 dark:text-white mb-2 flex items-center gap-2">
              <Sparkles size={16} className="text-primary" /> 
              Smart Updates
            </h4>
            <p className="text-xs text-gray-500 dark:text-gray-400 mb-4">
              Get notified when our AI predicts a price drop on items you love.
            </p>
            <div className="relative">
              <input 
                type="email" 
                placeholder="Enter email..." 
                className="w-full bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl py-3 px-4 pr-12 text-sm focus:ring-2 focus:ring-primary/20 outline-none transition-all"
              />
              <button className="absolute right-2 top-1/2 -translate-y-1/2 bg-primary text-white p-2 rounded-lg hover:scale-105 transition-transform">
                <Send size={14} />
              </button>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-gray-100 dark:border-gray-900 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-400 font-medium">
          <p>© {currentYear} Shemsu-Suk. All rights reserved.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-gray-900 dark:hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-gray-900 dark:hover:text-white">Terms of Service</a>
            <a href="#" className="hover:text-gray-900 dark:hover:text-white">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;