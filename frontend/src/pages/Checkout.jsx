import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';
import { MapPin, CreditCard, ShoppingBag, ArrowRight, Loader2, ShieldCheck, Lock, Smartphone } from 'lucide-react';

const Checkout = () => {
  const { cartItems, totalPrice, clearCart } = useCart();
  const { userInfo } = useAuth();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  
  const [address, setAddress] = useState({
    address: userInfo?.address || '', 
    city: userInfo?.city || '', 
    postalCode: userInfo?.postalCode || '', 
    country: 'Ethiopia'
  });

  const handleInputChange = (e) => {
    setAddress({ ...address, [e.target.name]: e.target.value });
  };

  const placeOrderHandler = async (e) => {
    e.preventDefault();
    if (!userInfo) return navigate('/login');
    
    if (!address.address.trim() || !address.city.trim()) {
      setError("Please define the full delivery vector.");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const response = await fetch('http://localhost:5000/api/orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${userInfo.token}`,
        },
        body: JSON.stringify({
          orderItems: cartItems,
          shippingAddress: address,
          paymentMethod: 'Telebirr', // Updated for clarity
          totalPrice: totalPrice,
        }),
      });

      const data = await response.json();

      if (response.ok && data.url) {
        // --- CRITICAL CHANGE FOR TELEBIRR ---
        // We redirect the user to the Chapa/Telebirr secure payment page
        window.location.href = data.url; 
      } else {
        setError(data.message || "Transmission Interrupted");
        setLoading(false);
      }
    } catch (err) {
      setError("Network Sync Failed. Please retry.");
      setLoading(false);
    }
  };

  if (cartItems.length === 0) {
    return (
      <div className="h-[70vh] flex flex-col items-center justify-center gap-6">
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="w-24 h-24 bg-gray-50 dark:bg-white/5 rounded-full flex items-center justify-center border border-gray-100 dark:border-white/10"
        >
            <ShoppingBag size={40} className="text-gray-300" />
        </motion.div>
        <div className="text-center">
          <h2 className="text-2xl font-black uppercase italic tracking-tighter">Inventory Empty</h2>
          <p className="text-gray-500 font-medium text-sm mt-1">No assets found in your current session.</p>
        </div>
        <button 
            onClick={() => navigate('/shop')} 
            className="bg-primary text-white px-10 py-4 rounded-2xl font-black text-xs uppercase tracking-widest hover:shadow-2xl hover:shadow-primary/30 transition-all active:scale-95"
        >
            Scan Collection
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto py-24 px-6 grid grid-cols-1 lg:grid-cols-12 gap-16">
      
      {/* Left Column: Form */}
      <motion.div 
        initial={{ opacity: 0, x: -20 }} 
        animate={{ opacity: 1, x: 0 }}
        className="lg:col-span-7"
      >
        <div className="mb-12">
            <h2 className="text-5xl font-black mb-3 tracking-tighter uppercase italic">Shipping Node</h2>
            <p className="text-gray-500 font-black text-[10px] uppercase tracking-[0.3em]">Phase 02: Logistics Configuration</p>
        </div>

        {error && (
          <div className="mb-8 p-4 bg-red-500/10 border border-red-500/20 text-red-500 rounded-2xl text-xs font-bold uppercase tracking-widest text-center">
            {error}
          </div>
        )}
        
        <form onSubmit={placeOrderHandler} className="space-y-10">
          <div className="grid grid-cols-1 gap-8">
            <div className="space-y-3">
              <label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 ml-2">Vector Address (Street/Area)</label>
              <input 
                name="address" 
                required 
                value={address.address}
                onChange={handleInputChange} 
                className="w-full bg-white dark:bg-gray-900 border border-gray-100 dark:border-white/5 p-6 rounded-[2rem] outline-none focus:ring-4 focus:ring-primary/10 transition-all text-sm font-bold shadow-sm" 
                placeholder="e.g. Bole, Near Friendship Mall" 
              />
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-3">
                <label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 ml-2">City Center</label>
                <input 
                    name="city" 
                    required 
                    value={address.city}
                    onChange={handleInputChange} 
                    className="w-full bg-white dark:bg-gray-900 border border-gray-100 dark:border-white/5 p-6 rounded-[2rem] outline-none focus:ring-4 focus:ring-primary/10 transition-all text-sm font-bold shadow-sm" 
                    placeholder="Addis Ababa" 
                />
              </div>
              <div className="space-y-3">
                <label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 ml-2">Postal Index</label>
                <input 
                    name="postalCode" 
                    required 
                    value={address.postalCode}
                    onChange={handleInputChange} 
                    className="w-full bg-white dark:bg-gray-900 border border-gray-100 dark:border-white/5 p-6 rounded-[2rem] outline-none focus:ring-4 focus:ring-primary/10 transition-all text-sm font-bold shadow-sm" 
                    placeholder="1000" 
                />
              </div>
            </div>
          </div>

          <div className="pt-12 border-t border-gray-100 dark:border-white/5">
            <div className="flex justify-between items-center mb-8">
                <h3 className="text-2xl font-black flex items-center gap-3 italic uppercase tracking-tighter">
                    <Smartphone size={24} className="text-primary" /> Mobile Gateway
                </h3>
                <div className="flex items-center gap-2 text-[10px] font-black text-green-500 bg-green-500/10 px-3 py-1 rounded-full uppercase">
                    <Lock size={10} /> Encryption Active
                </div>
            </div>
            
            {/* Telebirr Specific UI */}
            <div className="p-8 bg-primary/5 border-2 border-primary/30 rounded-[2.5rem] flex items-center justify-between group hover:bg-primary/10 transition-all cursor-pointer shadow-inner">
              <div className="flex items-center gap-6">
                <div className="px-4 py-2 bg-[#00adef] rounded-xl flex items-center justify-center font-black text-[10px] text-white tracking-widest italic shadow-lg">TELEBIRR</div>
                <div>
                    <span className="font-black text-sm uppercase block tracking-tight">Telebirr Direct</span>
                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">STK Push & PIN Auth</span>
                </div>
              </div>
              <ShieldCheck className="text-primary" size={28} strokeWidth={2.5} />
            </div>
          </div>

          <button 
            type="submit" 
            disabled={loading} 
            className="w-full bg-dark dark:bg-white text-white dark:text-dark py-7 rounded-[2.5rem] font-black text-lg uppercase tracking-[0.1em] flex items-center justify-center gap-4 hover:shadow-2xl hover:shadow-primary/30 transition-all active:scale-[0.98] disabled:opacity-50"
          >
            {loading ? <Loader2 className="animate-spin" /> : <>Authorize Acquisition <ArrowRight size={22}/></>}
          </button>
        </form>
      </motion.div>

      {/* Right Column: Order Summary */}
      <motion.div 
        initial={{ opacity: 0, x: 20 }} 
        animate={{ opacity: 1, x: 0 }} 
        className="lg:col-span-5"
      >
        <div className="bg-gray-50 dark:bg-gray-900/50 border border-gray-100 dark:border-white/5 rounded-[3rem] p-10 lg:sticky lg:top-24 backdrop-blur-sm">
            <h3 className="text-[10px] font-black mb-8 text-gray-400 uppercase tracking-[0.3em] italic border-b border-gray-200 dark:border-white/5 pb-4">Verification Summary</h3>
            
            <div className="space-y-8 mb-12 max-h-[45vh] overflow-y-auto pr-4 custom-scrollbar">
            {cartItems.map((item) => (
                <div key={item._id} className="flex justify-between items-center">
                <div className="flex items-center gap-5">
                    <div className="w-16 h-16 rounded-2xl overflow-hidden bg-white dark:bg-gray-800 border border-gray-100 dark:border-white/5 p-1">
                        <img src={item.image} alt={item.name} className="w-full h-full object-cover rounded-xl" />
                    </div>
                    <div>
                        <p className="font-black text-sm uppercase italic tracking-tighter leading-none">{item.name}</p>
                        <p className="text-[10px] text-gray-400 mt-2 font-bold uppercase tracking-widest">Quantity: {item.qty}</p>
                    </div>
                </div>
                <span className="font-black text-sm tracking-tight">${(item.qty * item.price).toFixed(2)}</span>
                </div>
            ))}
            </div>
            
            <div className="space-y-5 pt-8 border-t border-gray-200 dark:border-white/10">
                <div className="flex justify-between text-[10px] font-black uppercase tracking-widest text-gray-400">
                    <span>Subtotal Vector</span>
                    <span className="text-dark dark:text-white font-bold">${totalPrice.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-[10px] font-black uppercase tracking-widest text-gray-400">
                    <span>Neural Logistics</span>
                    <span className="text-green-500 font-bold">Encrypted / Free</span>
                </div>
                
                <div className="flex justify-between items-end pt-8">
                    <div>
                        <p className="text-[10px] font-black text-primary uppercase tracking-widest mb-1">Total Payload</p>
                        <h4 className="text-4xl font-black tracking-tighter italic leading-none">${totalPrice.toFixed(2)}</h4>
                    </div>
                    <div className="text-right">
                        <p className="text-[9px] font-bold text-gray-400 uppercase max-w-[120px] leading-tight italic">Prices inclusive of local neural taxes.</p>
                    </div>
                </div>
            </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Checkout;