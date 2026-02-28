import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { CheckCircle2, Package, ArrowRight, ShieldCheck, Cpu } from 'lucide-react';

const OrderSuccess = () => {
  const navigate = useNavigate();
  // In a real app, you'd pull the latest order ID from your Context or URL params
  const orderId = Math.random().toString(36).toUpperCase().substring(2, 10);

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4">
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-xl w-full bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-[3rem] p-8 md:p-12 text-center shadow-2xl"
      >
        {/* Animated Success Icon */}
        <motion.div 
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', damping: 12, stiffness: 200, delay: 0.2 }}
          className="w-24 h-24 bg-green-500/10 text-green-500 rounded-full flex items-center justify-center mx-auto mb-8"
        >
          <CheckCircle2 size={48} strokeWidth={2.5} />
        </motion.div>

        <h1 className="text-4xl font-black mb-2 tracking-tighter">Acquisition Confirmed</h1>
        <p className="text-gray-500 dark:text-gray-400 font-medium mb-8">
          Your request has been processed and logged into the Neural Ledger.
        </p>

        {/* Order Card */}
        <div className="bg-gray-50 dark:bg-gray-800/50 rounded-3xl p-6 mb-8 border border-gray-100 dark:border-gray-800">
          <div className="flex justify-between items-center mb-4 pb-4 border-b border-gray-200 dark:border-gray-700">
            <span className="text-[10px] font-black uppercase tracking-widest text-gray-400">Transaction ID</span>
            <span className="text-sm font-mono font-bold text-primary">SHM-{orderId}</span>
          </div>
          
          <div className="space-y-4">
            <div className="flex items-center gap-3 text-left">
              <div className="p-2 bg-white dark:bg-gray-800 rounded-lg shadow-sm">
                <Cpu size={16} className="text-primary" />
              </div>
              <div>
                <p className="text-xs font-black uppercase tracking-widest text-gray-400">Status</p>
                <p className="text-sm font-bold">Allocating Neural Resources</p>
              </div>
            </div>
            
            <div className="flex items-center gap-3 text-left">
              <div className="p-2 bg-white dark:bg-gray-800 rounded-lg shadow-sm">
                <ShieldCheck size={16} className="text-primary" />
              </div>
              <div>
                <p className="text-xs font-black uppercase tracking-widest text-gray-400">Security</p>
                <p className="text-sm font-bold">Verified via 256-bit Encryption</p>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation Actions */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <button 
            onClick={() => navigate('/profile')}
            className="flex items-center justify-center gap-2 py-4 bg-dark dark:bg-white text-white dark:text-dark rounded-2xl font-black text-sm hover:scale-[1.02] transition-transform active:scale-95"
          >
            <Package size={18} /> View Logistics
          </button>
          <button 
            onClick={() => navigate('/shop')}
            className="flex items-center justify-center gap-2 py-4 bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 rounded-2xl font-black text-sm hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
          >
            Continue Browsing <ArrowRight size={18} />
          </button>
        </div>

        <p className="mt-8 text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em]">
          Automated Transmission Complete
        </p>
      </motion.div>
    </div>
  );
};

export default OrderSuccess;