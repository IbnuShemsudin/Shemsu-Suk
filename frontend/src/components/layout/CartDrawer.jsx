import { motion, AnimatePresence } from 'framer-motion';
import { X, ShoppingBag, Trash2, ArrowRight, Plus, Minus } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../../context/CartContext'; // Injecting your real data

const CartDrawer = ({ isOpen, onClose }) => {
  const navigate = useNavigate();
  const { cartItems, removeFromCart, addToCart, totalPrice } = useCart();

  const handleCheckout = () => {
    onClose(); // Close the drawer first
    navigate('/checkout'); // Direct link to your new Checkout.jsx
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Overlay */}
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-md z-[60]"
          />
          {/* Drawer */}
          <motion.div 
            initial={{ x: '100%' }} 
            animate={{ x: 0 }} 
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 h-full w-full max-w-md bg-white dark:bg-gray-950 z-[70] shadow-2xl flex flex-col border-l border-gray-100 dark:border-white/5"
          >
            {/* Header */}
            <div className="p-8 border-b border-gray-100 dark:border-white/5 flex justify-between items-center">
              <div>
                <h2 className="text-2xl font-black italic tracking-tighter flex items-center gap-2 uppercase">
                  <ShoppingBag size={22} className="text-primary"/> Your Bag
                </h2>
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-1">
                  {cartItems.length} Nodes Loaded
                </p>
              </div>
              <button 
                onClick={onClose} 
                className="p-3 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-2xl transition-colors"
              >
                <X size={20}/>
              </button>
            </div>

            {/* Items List */}
            <div className="flex-1 overflow-y-auto p-8 space-y-8 custom-scrollbar">
              {cartItems.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center opacity-40">
                  <ShoppingBag size={48} className="mb-4" />
                  <p className="font-bold italic uppercase tracking-widest text-xs">Bag is empty</p>
                </div>
              ) : (
                cartItems.map((item) => (
                  <motion.div 
                    layout
                    key={item._id} 
                    className="flex gap-6 group"
                  >
                    <div className="w-24 h-28 bg-gray-100 dark:bg-gray-900 rounded-[1.5rem] overflow-hidden shrink-0 border border-gray-100 dark:border-white/5">
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1 flex flex-col justify-between py-1">
                      <div>
                        <div className="flex justify-between items-start">
                          <h4 className="font-black text-sm uppercase tracking-tight leading-tight max-w-[150px]">
                            {item.name}
                          </h4>
                          <button 
                            onClick={() => removeFromCart(item._id)}
                            className="text-gray-300 hover:text-red-500 transition-colors p-1"
                          >
                            <Trash2 size={16}/>
                          </button>
                        </div>
                        <p className="text-[10px] font-black text-primary uppercase mt-1">
                          {item.brand || 'Shemsu Edition'}
                        </p>
                      </div>

                      <div className="flex justify-between items-end">
                        <div className="flex items-center gap-3 bg-gray-50 dark:bg-white/5 px-3 py-1.5 rounded-xl border border-gray-100 dark:border-white/5">
                          <button 
                            onClick={() => addToCart(item, item.qty - 1)}
                            disabled={item.qty <= 1}
                            className="disabled:opacity-20"
                          >
                            <Minus size={12} />
                          </button>
                          <span className="text-xs font-black w-4 text-center">{item.qty}</span>
                          <button onClick={() => addToCart(item, item.qty + 1)}>
                            <Plus size={12} />
                          </button>
                        </div>
                        <span className="font-black text-sm">${(item.price * item.qty).toFixed(2)}</span>
                      </div>
                    </div>
                  </motion.div>
                ))
              )}
            </div>

            {/* Footer */}
            <div className="p-8 border-t border-gray-100 dark:border-white/5 space-y-6 bg-gray-50/50 dark:bg-white/5">
              <div className="space-y-2">
                <div className="flex justify-between font-black text-sm uppercase tracking-widest text-gray-400">
                  <span>Subtotal</span>
                  <span className="text-dark dark:text-white">${totalPrice.toFixed(2)}</span>
                </div>
                <p className="text-[10px] font-bold text-gray-500 italic">
                  Neural express shipping calculated at next stage.
                </p>
              </div>
              
              <button 
                onClick={handleCheckout}
                disabled={cartItems.length === 0}
                className="w-full bg-dark dark:bg-white text-white dark:text-dark py-5 rounded-[2rem] font-black uppercase tracking-widest flex items-center justify-center gap-3 hover:shadow-2xl transition-all active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
              >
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