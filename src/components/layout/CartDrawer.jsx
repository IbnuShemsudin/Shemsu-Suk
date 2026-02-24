import { motion, AnimatePresence } from 'framer-motion';
import { X, ShoppingBag, Trash2, ArrowRight } from 'lucide-react';

const CartDrawer = ({ isOpen, onClose }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Overlay */}
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[60]"
          />
          {/* Drawer */}
          <motion.div 
            initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 h-full w-full max-w-md bg-white dark:bg-gray-950 z-[70] shadow-2xl flex flex-col"
          >
            <div className="p-6 border-b border-gray-100 dark:border-gray-800 flex justify-between items-center">
              <h2 className="text-xl font-black flex items-center gap-2"><ShoppingBag size={20}/> Your Bag</h2>
              <button onClick={onClose} className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full"><X size={20}/></button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {/* Sample Item */}
              <div className="flex gap-4">
                <div className="w-20 h-24 bg-gray-100 rounded-xl overflow-hidden shrink-0">
                  <img src="https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=200" alt="product" className="w-full h-full object-cover" />
                </div>
                <div className="flex-1">
                  <h4 className="font-bold text-sm">Shemsu Aura Hoodie</h4>
                  <p className="text-xs text-gray-500 mb-2">Size: M</p>
                  <div className="flex justify-between items-center">
                    <span className="font-bold">$85.00</span>
                    <button className="text-gray-400 hover:text-red-500"><Trash2 size={16}/></button>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-6 border-t border-gray-100 dark:border-gray-800 space-y-4">
              <div className="flex justify-between font-bold text-lg">
                <span>Subtotal</span>
                <span>$85.00</span>
              </div>
              <p className="text-xs text-gray-500 text-center">Shipping and taxes calculated at checkout.</p>
              <button className="w-full bg-primary text-white py-4 rounded-2xl font-black flex items-center justify-center gap-2 hover:opacity-90">
                Checkout Now <ArrowRight size={20} />
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default CartDrawer;