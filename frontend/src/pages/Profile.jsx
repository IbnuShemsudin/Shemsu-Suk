import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';
import { User, Mail, Shield, Package, Settings, LogOut, Save, Edit2, Key, Clock, ChevronRight } from 'lucide-react';

const Profile = () => {
  const { userInfo, login, logout } = useAuth();
  
  // View Toggle State (Added)
  const [view, setView] = useState('account'); // 'account' or 'orders'
  const [orders, setOrders] = useState([]);
  const [ordersLoading, setOrdersLoading] = useState(false);

  // Form States
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });

  // Sync state with userInfo when it loads
  useEffect(() => {
    if (userInfo) {
      setName(userInfo.name);
      setEmail(userInfo.email);
    }
  }, [userInfo]);

  // Fetch Orders Logic (Added)
  useEffect(() => {
    if (view === 'orders' && userInfo) {
      const fetchOrders = async () => {
        setOrdersLoading(true);
        try {
          const response = await fetch('http://localhost:5000/api/orders/myorders', {
            headers: { Authorization: `Bearer ${userInfo.token}` },
          });
          const data = await response.json();
          setOrders(data);
        } catch (err) {
          console.error("Acquisition Log Error:", err);
        } finally {
          setOrdersLoading(false);
        }
      };
      fetchOrders();
    }
  }, [view, userInfo]);

  const submitHandler = async (e) => {
    e.preventDefault();
    setMessage({ type: '', text: '' });

    if (password !== confirmPassword) {
      return setMessage({ type: 'error', text: 'Passwords do not match' });
    }

    setLoading(true);
    try {
      const response = await fetch('http://localhost:5000/api/users/profile', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${userInfo.token}`,
        },
        body: JSON.stringify({ name, email, password }),
      });

      const data = await response.json();

      if (!response.ok) throw new Error(data.message || 'Update failed');

      login(data); // Update global AuthContext & LocalStorage
      setIsEditing(false);
      setPassword('');
      setConfirmPassword('');
      setMessage({ type: 'success', text: 'Neural Profile Updated' });
    } catch (err) {
      setMessage({ type: 'error', text: err.message });
    } finally {
      setLoading(false);
    }
  };

  if (!userInfo) return (
    <div className="h-[60vh] flex items-center justify-center font-bold text-gray-400">
      Please log in to view your profile.
    </div>
  );

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-4xl mx-auto py-12 px-4"
    >
      <div className="flex flex-col md:flex-row gap-8 items-start">
        
        {/* Sidebar Navigation */}
        <aside className="w-full md:w-64 space-y-2">
          <div className="p-6 bg-gray-50 dark:bg-gray-800 rounded-3xl mb-6">
            <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center text-white text-2xl font-black mb-4">
              {userInfo.name.charAt(0)}
            </div>
            <h2 className="font-black text-xl truncate">{userInfo.name.split(' ')[0]}</h2>
            <p className="text-xs text-gray-500 font-bold uppercase tracking-widest mt-1">
              {userInfo.isAdmin ? 'Neural Admin' : 'Neural Citizen'}
            </p>
          </div>

          <nav className="space-y-1">
            <button 
              onClick={() => setView('account')}
              className={`w-full flex items-center gap-3 px-6 py-4 rounded-2xl font-bold transition-all ${view === 'account' ? 'bg-dark text-white' : 'text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800'}`}
            >
              <User size={18} /> Account Info
            </button>
            <button 
              onClick={() => setView('orders')}
              className={`w-full flex items-center gap-3 px-6 py-4 rounded-2xl font-bold transition-all ${view === 'orders' ? 'bg-dark text-white' : 'text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800'}`}
            >
              <Package size={18} /> Order History
            </button>
            <button 
              onClick={() => {
                setView('account');
                setIsEditing(!isEditing);
              }}
              className={`w-full flex items-center gap-3 px-6 py-4 rounded-2xl font-bold transition-all ${isEditing ? 'text-primary bg-primary/10' : 'text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800'}`}
            >
              <Settings size={18} /> {isEditing ? 'Cancel Edit' : 'Edit Profile'}
            </button>
            <button 
              onClick={logout}
              className="w-full flex items-center gap-3 px-6 py-4 rounded-2xl text-red-500 font-bold hover:bg-red-50 transition-all mt-4"
            >
              <LogOut size={18} /> Terminate Session
            </button>
          </nav>
        </aside>

        {/* Main Content Area */}
        <div className="flex-1 bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-[2.5rem] p-8 md:p-12 shadow-sm">
          
          <AnimatePresence mode='wait'>
            {view === 'account' ? (
              <motion.div 
                key="account"
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
              >
                <div className="flex justify-between items-center mb-8">
                  <h3 className="text-2xl font-black">Account Details</h3>
                  {!isEditing && (
                    <button 
                      onClick={() => setIsEditing(true)}
                      className="flex items-center gap-2 text-sm font-bold text-primary hover:underline"
                    >
                      <Edit2 size={16} /> Edit
                    </button>
                  )}
                </div>

                {message.text && (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className={`p-4 rounded-2xl mb-6 text-sm font-bold ${message.type === 'success' ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'}`}
                  >
                    {message.text}
                  </motion.div>
                )}

                <form onSubmit={submitHandler} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-xs font-black text-gray-400 uppercase tracking-widest px-1">Full Name</label>
                      <div className="relative">
                        <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                        <input 
                          type="text" 
                          disabled={!isEditing}
                          className="w-full bg-gray-50 dark:bg-gray-800 py-4 pl-12 pr-4 rounded-2xl outline-none focus:ring-2 focus:ring-primary/20 transition-all disabled:opacity-70 font-bold"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs font-black text-gray-400 uppercase tracking-widest px-1">Email Address</label>
                      <div className="relative">
                        <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                        <input 
                          type="email" 
                          disabled={!isEditing}
                          className="w-full bg-gray-50 dark:bg-gray-800 py-4 pl-12 pr-4 rounded-2xl outline-none focus:ring-2 focus:ring-primary/20 transition-all disabled:opacity-70 font-bold"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                        />
                      </div>
                    </div>
                  </div>

                  {isEditing && (
                    <motion.div 
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      className="pt-4 border-t border-gray-100 dark:border-gray-800 space-y-6"
                    >
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <label className="text-xs font-black text-gray-400 uppercase tracking-widest px-1 text-primary">New Password</label>
                          <div className="relative">
                            <Key className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                            <input 
                              type="password" 
                              placeholder="Leave blank to keep same"
                              className="w-full bg-gray-50 dark:bg-gray-800 py-4 pl-12 pr-4 rounded-2xl outline-none focus:ring-2 focus:ring-primary/20 transition-all font-bold"
                              value={password}
                              onChange={(e) => setPassword(e.target.value)}
                            />
                          </div>
                        </div>
                        <div className="space-y-2">
                          <label className="text-xs font-black text-gray-400 uppercase tracking-widest px-1 text-primary">Confirm New Password</label>
                          <div className="relative">
                            <Key className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                            <input 
                              type="password" 
                              placeholder="Repeat new password"
                              className="w-full bg-gray-50 dark:bg-gray-800 py-4 pl-12 pr-4 rounded-2xl outline-none focus:ring-2 focus:ring-primary/20 transition-all font-bold"
                              value={confirmPassword}
                              onChange={(e) => setConfirmPassword(e.target.value)}
                            />
                          </div>
                        </div>
                      </div>

                      <button 
                        type="submit"
                        disabled={loading}
                        className="w-full bg-primary text-white py-4 rounded-2xl font-black flex items-center justify-center gap-3 hover:shadow-lg hover:shadow-primary/30 transition-all active:scale-95 disabled:opacity-50"
                      >
                        {loading ? 'Processing...' : <><Save size={20} /> Save Neural Profile</>}
                      </button>
                    </motion.div>
                  )}
                </form>

                {!isEditing && (
                  <div className="mt-12 p-6 bg-primary/5 border border-primary/10 rounded-3xl">
                    <h4 className="font-black text-primary text-sm uppercase tracking-wider mb-2">Neural Security Status</h4>
                    <p className="text-sm text-gray-500 leading-relaxed flex items-center gap-2">
                      <Shield size={14} className="text-primary" /> 
                      Active Session: 256-bit JWT Encryption.
                    </p>
                  </div>
                )}
              </motion.div>
            ) : (
              <motion.div 
                key="orders"
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
              >
                <h3 className="text-2xl font-black mb-8">Acquisition History</h3>
                
                {ordersLoading ? (
                  <div className="space-y-4">
                    {[1, 2].map(i => <div key={i} className="h-24 bg-gray-50 dark:bg-gray-800 animate-pulse rounded-3xl" />)}
                  </div>
                ) : orders.length === 0 ? (
                  <div className="py-12 text-center border-2 border-dashed border-gray-100 dark:border-gray-800 rounded-[2rem]">
                    <Clock className="mx-auto text-gray-300 mb-4" size={40} />
                    <p className="text-gray-500 font-bold italic">No acquisitions found in the cluster.</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {orders.map((order) => (
                      <div key={order._id} className="p-5 bg-gray-50 dark:bg-gray-800/50 border border-gray-100 dark:border-gray-800 rounded-3xl flex items-center justify-between group hover:border-primary/30 transition-all">
                        <div className="flex items-center gap-4">
                          <div className="p-3 bg-white dark:bg-gray-800 rounded-2xl">
                             <Package size={20} className="text-primary" />
                          </div>
                          <div>
                            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Order ID: {order._id.slice(-8)}</p>
                            <p className="font-black text-lg">${order.totalPrice.toFixed(2)}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-4">
                          <span className={`text-[10px] font-black uppercase px-3 py-1 rounded-full ${order.isPaid ? 'bg-green-100 text-green-600' : 'bg-yellow-100 text-yellow-600'}`}>
                            {order.isPaid ? 'Paid' : 'Pending'}
                          </span>
                          <ChevronRight size={18} className="text-gray-300 group-hover:text-primary transition-colors" />
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>

        </div>
      </div>
    </motion.div>
  );
};

export default Profile;