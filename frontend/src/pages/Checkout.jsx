import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';
import { MapPin, CreditCard, ShoppingBag, ArrowRight, Loader2 } from 'lucide-react';

const Checkout = () => {
  const { cartItems, totalPrice, clearCart } = useCart();
  const { userInfo } = useAuth();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [address, setAddress] = useState({
    address: '', city: '', postalCode: '', country: 'Ethiopia'
  });

  const handleInputChange = (e) => {
    setAddress({ ...address, [e.target.name]: e.target.value });
  };

  const placeOrderHandler = async (e) => {
    e.preventDefault();
    setLoading(true);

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
          paymentMethod: 'Telebirr / PayPal', // Placeholder for now
          totalPrice: totalPrice,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        clearCart(); // We'll need to add this to CartContext
        navigate(`/order/${data._id}`);
      }
    } catch (err) {
      console.error("Order failed:", err);
    } finally {
      setLoading(false);
    }
  };

  if (cartItems.length === 0) {
    return (
      <div className="h-[60vh] flex flex-col items-center justify-center gap-4">
        <ShoppingBag size={64} className="text-gray-200" />
        <p className="text-xl font-bold text-gray-400">Your cart is empty.</p>
        <button onClick={() => navigate('/shop')} className="text-primary font-black underline">Go Shopping</button>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto py-12 px-4 grid grid-cols-1 lg:grid-cols-2 gap-12">
      <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
        <h2 className="text-3xl font-black mb-8">Shipping Details</h2>
        <form onSubmit={placeOrderHandler} className="space-y-6">
          <div className="grid grid-cols-1 gap-6">
            <div className="space-y-2">
              <label className="text-xs font-black uppercase tracking-widest text-gray-400">Street Address</label>
              <input name="address" required onChange={handleInputChange} className="w-full bg-gray-50 dark:bg-gray-800 p-4 rounded-2xl outline-none focus:ring-2 focus:ring-primary/20" placeholder="e.g. Bole, Kebele 03" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-xs font-black uppercase tracking-widest text-gray-400">City</label>
                <input name="city" required onChange={handleInputChange} className="w-full bg-gray-50 dark:bg-gray-800 p-4 rounded-2xl outline-none focus:ring-2 focus:ring-primary/20" placeholder="Addis Ababa" />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-black uppercase tracking-widest text-gray-400">Postal Code</label>
                <input name="postalCode" required onChange={handleInputChange} className="w-full bg-gray-50 dark:bg-gray-800 p-4 rounded-2xl outline-none focus:ring-2 focus:ring-primary/20" placeholder="1000" />
              </div>
            </div>
          </div>

          <div className="pt-8 border-t border-gray-100 dark:border-gray-800">
            <h3 className="text-xl font-black mb-4 flex items-center gap-2"><CreditCard size={20} /> Payment</h3>
            <div className="p-6 bg-primary/5 border border-primary/20 rounded-2xl flex items-center justify-between">
              <span className="font-bold">Neural Checkout (Telebirr/Card)</span>
              <div className="flex gap-2">
                <div className="w-8 h-5 bg-blue-600 rounded"></div>
                <div className="w-8 h-5 bg-yellow-500 rounded"></div>
              </div>
            </div>
          </div>

          <button type="submit" disabled={loading} className="w-full bg-primary text-white py-5 rounded-2xl font-black text-lg flex items-center justify-center gap-3 hover:scale-[1.02] transition-transform disabled:opacity-50">
            {loading ? <Loader2 className="animate-spin" /> : <>Complete Order <ArrowRight /></>}
          </button>
        </form>
      </motion.div>

      {/* Order Summary */}
      <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="bg-gray-50 dark:bg-gray-900 rounded-[2.5rem] p-8 h-fit lg:sticky lg:top-24">
        <h3 className="text-2xl font-black mb-6">Order Summary</h3>
        <div className="space-y-4 mb-8">
          {cartItems.map((item) => (
            <div key={item._id} className="flex justify-between items-center">
              <span className="text-gray-500 font-medium">{item.qty}x {item.name}</span>
              <span className="font-bold">${(item.qty * item.price).toFixed(2)}</span>
            </div>
          ))}
        </div>
        <div className="space-y-2 pt-4 border-t border-gray-200 dark:border-gray-800">
          <div className="flex justify-between text-sm">
            <span className="text-gray-500">Subtotal</span>
            <span>${totalPrice.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-500">Shipping</span>
            <span className="text-green-500 font-bold">FREE</span>
          </div>
          <div className="flex justify-between text-2xl font-black pt-4">
            <span>Total</span>
            <span>${totalPrice.toFixed(2)}</span>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Checkout;