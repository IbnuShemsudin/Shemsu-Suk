import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Plus, Edit, Trash2, Package, Search, Loader2, 
  AlertCircle, CheckCircle, XCircle, Eye, 
  ReceiptText, ShoppingCart, ArrowRight, ExternalLink 
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('products'); 
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleteLoading, setDeleteLoading] = useState(null);
  const [actionLoading, setActionLoading] = useState(null);
  const { userInfo } = useAuth();

  const API_URL = 'http://127.0.0.1:5000';

  // --- DATA FETCHING ---
  const fetchProducts = async () => {
    try {
      const res = await fetch(`${API_URL}/api/products`);
      if (!res.ok) throw new Error("Inventory link severed.");
      const data = await res.json();
      setProducts(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Product Sync Failed", err);
    }
  };

  const fetchOrders = async () => {
    if (!userInfo?.token) return;
    try {
      const res = await fetch(`${API_URL}/api/orders`, {
        headers: { Authorization: `Bearer ${userInfo.token}` },
      });
      if (!res.ok) throw new Error("Order queue inaccessible.");
      const data = await res.json();
      setOrders(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Order Sync Failed", err);
    }
  };

  const loadAllData = async () => {
    setLoading(true);
    await Promise.all([fetchProducts(), fetchOrders()]);
    setLoading(false);
  };

  useEffect(() => {
    // Ensure we have a user before trying to load protected data
    if (userInfo) {
      loadAllData();
    }
  }, [userInfo]);

  // --- HANDLERS ---
  const deleteHandler = async (id) => {
    if (!window.confirm("CRITICAL: Terminate this product data permanently?")) return;
    
    try {
      setDeleteLoading(id);
      const res = await fetch(`${API_URL}/api/products/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${userInfo.token}` },
      });
      
      if (res.ok) {
        setProducts(prev => prev.filter((p) => p._id !== id));
      } else {
        const error = await res.json();
        throw new Error(error.message || 'Deletions restricted by neural firewall.');
      }
    } catch (err) {
      alert(err.message);
    } finally {
      setDeleteLoading(null);
    }
  };

  const approveOrderHandler = async (id) => {
    try {
      setActionLoading(id);
      const res = await fetch(`${API_URL}/api/orders/${id}/pay`, {
        method: 'PUT',
        headers: { 
          'Content-Type': 'application/json',
          Authorization: `Bearer ${userInfo.token}` 
        },
        body: JSON.stringify({ status: 'Approved' }) // Added body just in case backend requires it
      });

      if (res.ok) {
        // Success: Update the local state to show verified status
        setOrders(prevOrders => 
          prevOrders.map(o => o._id === id ? { ...o, isPaid: true, status: 'Approved' } : o)
        );
      } else {
        const error = await res.json();
        throw new Error(error.message || "Verification handshake failed.");
      }
    } catch (err) {
      alert(err.message);
    } finally {
      setActionLoading(null);
    }
  };

  // --- STATS ---
  const outOfStockCount = products.filter(p => p.countInStock === 0).length;
  const pendingOrders = orders.filter(o => !o.isPaid).length;

  return (
    <div className="pt-32 px-4 md:px-20 min-h-screen bg-[#050505] text-white">
      
      {/* HEADER SECTION */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6"
      >
        <div>
          <h1 className="text-6xl font-black tracking-tighter italic uppercase">
            Neural <span className="text-primary">Command</span>
          </h1>
          <p className="text-gray-500 font-bold text-[10px] uppercase tracking-[0.4em] mt-2 block">
            Sector: {activeTab === 'products' ? 'Inventory Control' : 'Transaction Verification'}
          </p>
        </div>
        
        <div className="flex gap-4">
          <button 
            onClick={() => setActiveTab('products')}
            className={`px-8 py-4 rounded-2xl font-black text-[10px] tracking-widest uppercase transition-all ${activeTab === 'products' ? 'bg-white text-black shadow-xl shadow-white/10' : 'bg-white/5 text-gray-500 border border-white/10'}`}
          >
            Inventory
          </button>
          <button 
            onClick={() => setActiveTab('orders')}
            className={`px-8 py-4 rounded-2xl font-black text-[10px] tracking-widest uppercase transition-all ${activeTab === 'orders' ? 'bg-white text-black shadow-xl shadow-white/10' : 'bg-white/5 text-gray-500 border border-white/10'}`}
          >
            Orders ({pendingOrders})
          </button>
        </div>
      </motion.div>

      {/* STATS PREVIEW */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        {[
          { label: "Assets Indexed", value: products.length, icon: <Package className="text-primary" /> },
          { label: "Neural Alerts", value: outOfStockCount, icon: <AlertCircle className="text-red-500" /> },
          { label: "Pending Verification", value: pendingOrders, icon: <ReceiptText className="text-accent" /> }
        ].map((stat, i) => (
          <motion.div 
            key={i} 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.1 }}
            className="bg-white/5 border border-white/10 p-8 rounded-[2.5rem] flex items-center justify-between backdrop-blur-xl group hover:border-primary/30 transition-all"
          >
            <div>
              <p className="text-[9px] font-black text-gray-500 uppercase tracking-[0.3em]">{stat.label}</p>
              <p className="text-4xl font-black mt-1 italic">{loading ? "..." : stat.value}</p>
            </div>
            <div className="p-5 bg-white/5 rounded-[1.5rem] group-hover:bg-primary/10 transition-colors">{stat.icon}</div>
          </motion.div>
        ))}
      </div>

      {/* MAIN CONTENT AREA */}
      <div className="bg-white/5 border border-white/10 rounded-[3rem] overflow-hidden mb-20 backdrop-blur-xl shadow-2xl">
        {loading ? (
          <div className="py-40 flex flex-col items-center justify-center">
            <Loader2 className="animate-spin text-primary mb-6" size={50} />
            <p className="text-[10px] font-black tracking-[0.5em] text-gray-500 uppercase">Synchronizing Neural Grid...</p>
          </div>
        ) : (
          <AnimatePresence mode="wait">
            
            {/* --- TAB: PRODUCTS --- */}
            {activeTab === 'products' && (
              <motion.div 
                key="products"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
              >
                <div className="p-10 border-b border-white/10 flex justify-between items-center">
                   <h3 className="font-black italic uppercase tracking-tighter text-xl">Inventory Catalog</h3>
                   <Link to="/admin/product/create" className="bg-primary text-black px-6 py-3 rounded-xl font-black text-[10px] uppercase tracking-widest flex items-center gap-2 hover:bg-white transition-all">
                      <Plus size={16} /> New Asset
                   </Link>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left">
                    <thead>
                      <tr className="bg-white/[0.02] text-gray-500 text-[9px] font-black uppercase tracking-[0.3em]">
                        <th className="px-10 py-6">Identity</th>
                        <th className="px-10 py-6">Category</th>
                        <th className="px-10 py-6">Price</th>
                        <th className="px-10 py-6">Status</th>
                        <th className="px-10 py-6 text-right">Operation</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                      {products.map((product) => (
                        <tr key={product._id} className="group hover:bg-white/[0.01] transition-colors">
                          <td className="px-10 py-6 flex items-center gap-4">
                            <img 
                              src={product.image?.startsWith('http') ? product.image : `${API_URL}${product.image}`} 
                              className="w-14 h-14 rounded-2xl object-cover border border-white/10 group-hover:scale-105 transition-transform" 
                              alt={product.name} 
                            />
                            <span className="font-black text-sm uppercase italic">{product.name}</span>
                          </td>
                          <td className="px-10 py-6">
                            <span className="px-3 py-1 bg-white/5 rounded-lg text-[9px] font-black text-gray-400 uppercase">{product.category}</span>
                          </td>
                          <td className="px-10 py-6 font-mono font-bold text-primary">${product.price}</td>
                          <td className="px-10 py-6">
                            <div className="flex items-center gap-2">
                               <div className={`w-1.5 h-1.5 rounded-full ${product.countInStock > 0 ? 'bg-green-500' : 'bg-red-500 animate-pulse'}`} />
                               <span className="text-[10px] font-black text-gray-400 uppercase">{product.countInStock} Units</span>
                            </div>
                          </td>
                          <td className="px-10 py-6 text-right space-x-2">
                            <Link to={`/admin/product/${product._id}/edit`} className="inline-block p-3 bg-white/5 rounded-xl hover:bg-white hover:text-black transition-all"><Edit size={16}/></Link>
                            <button onClick={() => deleteHandler(product._id)} className="p-3 bg-white/5 rounded-xl hover:bg-red-500 transition-all">
                                {deleteLoading === product._id ? <Loader2 className="animate-spin" size={16}/> : <Trash2 size={16}/>}
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </motion.div>
            )}

            {/* --- TAB: ORDERS (APPROVAL SYSTEM) --- */}
            {activeTab === 'orders' && (
              <motion.div 
                key="orders"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="p-10"
              >
                <h3 className="font-black italic uppercase tracking-tighter text-xl mb-10">Verification Queue</h3>
                <div className="grid grid-cols-1 gap-6">
                  {orders.length === 0 ? (
                    <div className="py-20 text-center opacity-20"><ShoppingCart size={60} className="mx-auto mb-4" /><p className="font-black uppercase tracking-widest text-xs">No Pending Transmissions</p></div>
                  ) : (
                    orders.map((order) => (
                      <div key={order._id} className="bg-white/[0.03] border border-white/5 p-8 rounded-[2.5rem] flex flex-col lg:flex-row justify-between items-center gap-8 group hover:border-primary/20 transition-all">
                        
                        <div className="flex items-center gap-8">
                          <div className="relative group/img">
                            <img 
                              src={order.paymentScreenshot?.startsWith('http') ? order.paymentScreenshot : `${API_URL}${order.paymentScreenshot}`} 
                              className="w-24 h-24 rounded-[1.5rem] object-cover border border-white/10 cursor-zoom-in brightness-75 group-hover/img:brightness-100 transition-all"
                              onClick={() => window.open(order.paymentScreenshot?.startsWith('http') ? order.paymentScreenshot : `${API_URL}${order.paymentScreenshot}`)}
                              alt="Telebirr Receipt"
                            />
                            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover/img:opacity-100 transition-opacity pointer-events-none">
                               <ExternalLink size={20} className="text-primary" />
                            </div>
                          </div>

                          <div>
                            <div className="flex items-center gap-2 mb-1">
                                <span className="text-[9px] font-black text-primary uppercase tracking-[0.2em]">User ID: {order.user?._id?.slice(-6)}</span>
                                {order.isPaid && <CheckCircle size={12} className="text-green-500" />}
                            </div>
                            <h4 className="font-black text-xl italic uppercase tracking-tighter leading-tight">{order.user?.name || 'Anonymous Node'}</h4>
                            <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest mt-1">Method: Telebirr Portal</p>
                          </div>
                        </div>

                        <div className="text-center lg:text-left">
                            <span className="text-[9px] font-black text-gray-500 uppercase block mb-1">Value Payload</span>
                            <span className="text-3xl font-black italic text-primary">${order.totalPrice?.toFixed(2)}</span>
                        </div>

                        <div className="flex items-center gap-4">
                           {order.isPaid ? (
                             <div className="flex items-center gap-2 px-6 py-3 bg-green-500/10 text-green-500 rounded-2xl font-black text-[10px] uppercase tracking-widest border border-green-500/20">
                                <CheckCircle size={14} /> Verified & Paid
                             </div>
                           ) : (
                             <>
                                <button 
                                  onClick={() => approveOrderHandler(order._id)}
                                  disabled={actionLoading === order._id}
                                  className="flex items-center gap-3 bg-primary text-black px-8 py-4 rounded-2xl font-black text-[10px] uppercase tracking-widest hover:bg-white hover:scale-105 transition-all shadow-lg shadow-primary/10"
                                >
                                  {actionLoading === order._id ? <Loader2 className="animate-spin" size={14}/> : <CheckCircle size={14}/>}
                                  Confirm Transfer
                                </button>
                                <button className="p-4 bg-white/5 rounded-2xl text-red-500 hover:bg-red-500 hover:text-white transition-all">
                                   <XCircle size={18} />
                                </button>
                             </>
                           )}
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;