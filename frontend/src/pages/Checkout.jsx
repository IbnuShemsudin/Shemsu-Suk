import { useState, useEffect } from 'react'; // Added useEffect for preview cleanup
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, ShoppingBag, ArrowRight, Loader2, ShieldCheck, Lock, Smartphone, Image as ImageIcon, CheckCircle2 } from 'lucide-react';

const Checkout = () => {
  const { cartItems, totalPrice, clearCart } = useCart();
  const { userInfo } = useAuth();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [paymentScreenshot, setPaymentScreenshot] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null); // New: For UI Preview

  const [address, setAddress] = useState({
    address: userInfo?.address || '', 
    city: userInfo?.city || '', 
    postalCode: userInfo?.postalCode || '', 
    country: 'Ethiopia'
  });

  const handleInputChange = (e) => {
    setAddress({ ...address, [e.target.name]: e.target.value });
  };

  const handleScreenshot = (e) => {
    const file = e.target.files;
    setPaymentScreenshot(file);
    
    // Create preview URL
    if (file) {
        const url = URL.createObjectURL(file);
        setPreviewUrl(url);
    }
  };

  const placeOrderHandler = async (e) => {
    e.preventDefault();

    if (!userInfo) return navigate('/login');

    if (!paymentScreenshot) {
      setError("Please upload Telebirr screenshot");
      return;
    }

    if (!address.address.trim() || !address.city.trim()) {
      setError("Please define the full delivery vector.");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const formData = new FormData();

      formData.append('orderItems', JSON.stringify(cartItems));
      formData.append('shippingAddress', JSON.stringify(address));
      formData.append('paymentMethod', 'Telebirr');
      formData.append('totalPrice', totalPrice);
      formData.append('screenshot', paymentScreenshot);

      const response = await fetch('http://127.0.0.1:5000/api/orders', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${userInfo.token}`,
        },
        body: formData,
      });

      const data = await response.json();

      if (response.ok) {
        alert("Order submitted. Waiting admin approval");
        clearCart();
        navigate('/orders');
      } else {
        setError(data.message || "Transmission Interrupted");
      }

    } catch (err) {
      setError("Network Sync Failed. Please retry.");
    }

    setLoading(false);
  };

  if (cartItems.length === 0) {
    return (
      <div className="h-screen flex flex-col items-center justify-center gap-6 bg-white dark:bg-[#050505]">
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="w-32 h-32 bg-gray-50 dark:bg-white/5 rounded-[2.5rem] flex items-center justify-center border border-gray-100 dark:border-white/10 shadow-2xl"
        >
            <ShoppingBag size={50} className="text-gray-300 dark:text-gray-600" />
        </motion.div>
        <div className="text-center">
          <h2 className="text-4xl font-black uppercase italic tracking-tighter dark:text-white">Inventory Empty</h2>
          <p className="text-gray-500 font-bold text-[10px] uppercase tracking-[0.3em] mt-2">No assets found in current session</p>
        </div>
        <button 
            onClick={() => navigate('/shop')} 
            className="mt-4 bg-primary text-white px-12 py-5 rounded-2xl font-black text-xs uppercase tracking-widest hover:shadow-2xl hover:shadow-primary/30 transition-all active:scale-95"
        >
            Scan Collection
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white dark:bg-[#050505] dark:text-white transition-colors duration-500">
      <div className="max-w-7xl mx-auto py-32 px-6 grid grid-cols-1 lg:grid-cols-12 gap-16">
        
        {/* Left Column: Logistics */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }} 
          animate={{ opacity: 1, y: 0 }}
          className="lg:col-span-7"
        >
          <div className="mb-12">
              <div className="flex items-center gap-2 mb-4">
                  <div className="h-[2px] w-8 bg-primary"></div>
                  <span className="text-primary font-black text-[10px] uppercase tracking-[0.4em]">Node Configuration</span>
              </div>
              <h2 className="text-6xl font-black mb-3 tracking-tighter uppercase italic leading-none">Shipping <br/><span className="text-gray-300 dark:text-white/10">Logistics</span></h2>
          </div>

          <AnimatePresence>
            {error && (
              <motion.div 
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="mb-8 p-5 bg-red-500/10 border-l-4 border-red-500 text-red-500 rounded-r-2xl text-[10px] font-black uppercase tracking-widest"
              >
                System Alert: {error}
              </motion.div>
            )}
          </AnimatePresence>
          
          <form onSubmit={placeOrderHandler} className="space-y-12">

            {/* Address Vector */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="md:col-span-2">
                <label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 mb-3 block ml-2">Terminal Address</label>
                <input 
                  name="address" 
                  required 
                  value={address.address}
                  onChange={handleInputChange} 
                  className="w-full p-6 rounded-[1.5rem] border dark:border-white/10 dark:bg-white/5 focus:border-primary transition-all outline-none font-bold"
                  placeholder="Street / District"
                />
              </div>

              <div>
                <label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 mb-3 block ml-2">City Node</label>
                <input 
                  name="city" 
                  required 
                  value={address.city}
                  onChange={handleInputChange} 
                  className="w-full p-6 rounded-[1.5rem] border dark:border-white/10 dark:bg-white/5 focus:border-primary transition-all outline-none font-bold"
                  placeholder="Addis Ababa"
                />
              </div>

              <div>
                <label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 mb-3 block ml-2">Postal Index</label>
                <input 
                  name="postalCode" 
                  required 
                  value={address.postalCode}
                  onChange={handleInputChange} 
                  className="w-full p-6 rounded-[1.5rem] border dark:border-white/10 dark:bg-white/5 focus:border-primary transition-all outline-none font-bold"
                  placeholder="1000"
                />
              </div>
            </div>

            {/* Telebirr Payment Portal */}
            <div className="p-10 bg-gradient-to-br from-primary/10 to-transparent border-2 border-primary/20 rounded-[3rem] relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
                  <Smartphone size={120} />
              </div>

              <div className="flex items-center gap-4 mb-8">
                <div className="p-3 bg-primary rounded-2xl text-white shadow-lg shadow-primary/20">
                    <Smartphone size={24} />
                </div>
                <div>
                    <h3 className="font-black uppercase italic tracking-tighter text-xl">Telebirr Portal</h3>
                    <p className="text-[10px] font-black text-primary uppercase tracking-widest">Manual Verification Protocol</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
                  <div className="space-y-4">
                    <div className="bg-white/5 p-4 rounded-2xl border border-white/10 backdrop-blur-sm">
                        <span className="text-[9px] font-black text-gray-500 uppercase block mb-1">Receiver Account</span>
                        <span className="text-xl font-black italic tracking-widest">0963764285</span>
                    </div>
                    <p className="text-xs text-gray-500 font-medium leading-relaxed">
                      Complete your transfer via Telebirr. Once confirmed, upload a high-resolution screenshot of the receipt for admin validation.
                    </p>
                  </div>

                  <div className="relative group/upload">
                    <label className="flex flex-col items-center justify-center w-full h-48 border-2 border-dashed border-gray-200 dark:border-white/10 rounded-[2rem] cursor-pointer hover:border-primary/50 transition-all bg-white/50 dark:bg-black/20 overflow-hidden">
                       {previewUrl ? (
                           <motion.img 
                            initial={{ opacity: 0 }} 
                            animate={{ opacity: 1 }} 
                            src={previewUrl} 
                            className="w-full h-full object-cover" 
                           />
                       ) : (
                        <div className="flex flex-col items-center gap-2">
                            <ImageIcon className="text-gray-400 group-hover/upload:text-primary transition-colors" />
                            <span className="text-[10px] font-black uppercase tracking-widest text-gray-400">Upload Receipt</span>
                        </div>
                       )}
                        <input
                            type="file"
                            accept="image/*"
                            onChange={handleScreenshot}
                            required
                            className="hidden"
                        />
                    </label>
                  </div>
              </div>
            </div>

            <button 
              type="submit" 
              disabled={loading}
              className="w-full relative overflow-hidden group bg-black dark:bg-white dark:text-black text-white py-8 rounded-[2rem] font-black uppercase tracking-[0.3em] text-xs transition-all hover:shadow-2xl active:scale-[0.98] disabled:opacity-50"
            >
              <div className="flex items-center justify-center gap-3">
                {loading ? <Loader2 className="animate-spin" /> : <>Place Order <ArrowRight size={16} className="group-hover:translate-x-2 transition-transform"/></>}
              </div>
            </button>

          </form>
        </motion.div>

        {/* Right Column: Order DNA */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }} 
          animate={{ opacity: 1, x: 0 }} 
          className="lg:col-span-5"
        >
          <div className="sticky top-32 space-y-6">
            <div className="bg-gray-50 dark:bg-white/5 rounded-[3rem] p-10 border border-gray-100 dark:border-white/10 backdrop-blur-xl">
              <div className="flex justify-between items-center mb-10">
                <h3 className="font-black uppercase italic tracking-tighter text-2xl">Order Summary</h3>
                <div className="px-4 py-1 bg-primary/10 rounded-full text-[9px] font-black text-primary uppercase tracking-widest">{cartItems.length} Assets</div>
              </div>

              <div className="space-y-6 max-h-[400px] overflow-y-auto pr-4 custom-scrollbar">
                {cartItems.map((item) => (
                  <div key={item._id} className="flex justify-between items-center group">
                    <div>
                        <p className="font-black uppercase text-xs italic group-hover:text-primary transition-colors">{item.name}</p>
                        <p className="text-[10px] text-gray-400 font-bold tracking-widest">QUANTITY: {item.qty}</p>
                    </div>
                    <span className="font-black text-sm tracking-tighter">${(item.qty * item.price).toFixed(2)}</span>
                  </div>
                ))}
              </div>

              <div className="mt-12 pt-10 border-t border-gray-200 dark:border-white/5 space-y-6">
                <div className="flex justify-between text-[10px] font-black text-gray-400 uppercase tracking-[0.3em]">
                  <span>Logistics/Tax</span>
                  <span>$0.00</span>
                </div>
                <div className="flex justify-between items-end">
                  <span className="font-black uppercase italic text-gray-500">Net Total</span>
                  <span className="text-5xl font-black italic tracking-tighter text-black dark:text-white">
                    ${totalPrice.toFixed(2)}
                  </span>
                </div>
              </div>
            </div>

            {/* Security Protocol Badges */}
            <div className="grid grid-cols-2 gap-4">
                <div className="p-6 bg-white dark:bg-white/5 border border-gray-100 dark:border-white/10 rounded-3xl flex flex-col items-center gap-2">
                    <ShieldCheck size={20} className="text-primary" />
                    <span className="text-[8px] font-black uppercase tracking-[0.2em] text-gray-400">Secure Node</span>
                </div>
                <div className="p-6 bg-white dark:bg-white/5 border border-gray-100 dark:border-white/10 rounded-3xl flex flex-col items-center gap-2">
                    <Lock size={20} className="text-primary" />
                    <span className="text-[8px] font-black uppercase tracking-[0.2em] text-gray-400">Encrypted</span>
                </div>
            </div>
          </div>
        </motion.div>

      </div>
    </div>
  );
};

export default Checkout;