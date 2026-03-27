import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Edit, Trash2, Package, Search, Loader2, AlertCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const AdminDashboard = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleteLoading, setDeleteLoading] = useState(null); 
  const { userInfo } = useAuth(); 

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const res = await fetch('http://localhost:5000/api/products');
      const data = await res.json();
      setProducts(data);
    } catch (err) {
      console.error("Dashboard Sync Failed", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // ✅ DYNAMIC STATS CALCULATION
  const outOfStockCount = products.filter(p => p.countInStock === 0).length;
  const totalNeuralTags = products.reduce((acc, p) => acc + (p.aiTags?.length || 0), 0);

  const deleteHandler = async (id) => {
    if (!userInfo?.token) {
      alert("Neural handshake lost. Please re-authenticate.");
      return;
    }

    if (window.confirm("CRITICAL: Terminate this product data permanently?")) {
      try {
        setDeleteLoading(id);
        const res = await fetch(`http://localhost:5000/api/products/${id}`, {
          method: 'DELETE',
          headers: {
            Authorization: `Bearer ${userInfo.token}`,
          },
        });

        const data = await res.json();
        if (!res.ok) throw new Error(data.message || 'Deletions restricted by neural firewall.');

        setProducts(products.filter((p) => p._id !== id));
      } catch (err) {
        alert(err.message);
      } finally {
        setDeleteLoading(null);
      }
    }
  };

  return (
    <div className="pt-32 px-4 md:px-20 min-h-screen bg-[#050505] text-white">
      {/* HEADER */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6"
      >
        <div>
          <h1 className="text-5xl font-black tracking-tighter">NEURAL <span className="text-primary">COMMAND</span></h1>
          <p className="text-gray-500 font-medium mt-2">Inventory Management & Product Control</p>
        </div>
        <Link to="/admin/product/create" className="bg-primary text-white px-8 py-4 rounded-2xl font-black flex items-center gap-2 hover:shadow-lg hover:shadow-primary/30 transition-all active:scale-95">
          <Plus size={20} /> INITIALIZE NEW PRODUCT
        </Link>
      </motion.div>

      {/* STATS PREVIEW */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        {[
          { label: "Total Inventory", value: products.length, icon: <Package className="text-primary" /> },
          { label: "Out of Stock", value: outOfStockCount, icon: <AlertCircle className="text-red-500" /> },
          { label: "Neural Tags Active", value: totalNeuralTags, icon: <Search className="text-accent" /> }
        ].map((stat, i) => (
          <motion.div 
            key={i} 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.1 }}
            className="bg-white/5 border border-white/10 p-6 rounded-[2rem] flex items-center justify-between backdrop-blur-md"
          >
            <div>
              <p className="text-xs font-bold text-gray-500 uppercase tracking-widest">{stat.label}</p>
              <p className="text-3xl font-black mt-1">{loading ? "---" : stat.value}</p>
            </div>
            <div className="p-4 bg-white/5 rounded-2xl">{stat.icon}</div>
          </motion.div>
        ))}
      </div>

      {/* PRODUCT TABLE */}
      <div className="bg-white/5 border border-white/10 rounded-[2.5rem] overflow-hidden mb-20 backdrop-blur-xl">
        {loading ? (
          <div className="py-40 flex flex-col items-center justify-center">
            <Loader2 className="animate-spin text-primary mb-4" size={40} />
            <p className="text-xs font-black tracking-[0.3em] text-gray-500 uppercase">Syncing Neural Assets...</p>
          </div>
        ) : products.length === 0 ? (
          <div className="py-40 text-center">
            <Package className="mx-auto text-gray-700 mb-4" size={48} />
            <p className="text-gray-500 italic">No assets detected in this sector.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-white/10 bg-white/5 text-gray-400 text-xs font-black uppercase tracking-widest">
                  <th className="px-8 py-6">Product</th>
                  <th className="px-8 py-6">Category</th>
                  <th className="px-8 py-6">Price</th>
                  <th className="px-8 py-6">Stock Status</th>
                  <th className="px-8 py-6 text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                <AnimatePresence>
                  {products.map((product) => (
                    <motion.tr 
                      key={product._id}
                      layout
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="border-b border-white/5 hover:bg-white/[0.02] transition-colors group"
                    >
                      <td className="px-8 py-6 flex items-center gap-4">
                        <img 
                          // ✅ FIX: Dynamic path resolution for local vs external assets
                          src={product.image?.startsWith('http') ? product.image : `http://localhost:5000${product.image}`} 
                          alt="" 
                          className="w-12 h-12 rounded-xl object-cover grayscale group-hover:grayscale-0 transition-all border border-white/10" 
                        />
                        <span className="font-bold text-sm tracking-tight">{product.name}</span>
                      </td>
                      <td className="px-8 py-6">
                        <span className="px-3 py-1 bg-white/10 rounded-full text-[10px] font-black uppercase tracking-tighter">
                          {product.category}
                        </span>
                      </td>
                      <td className="px-8 py-6 font-mono text-primary font-bold">
                        ${product.price?.toLocaleString()}
                      </td>
                      <td className="px-8 py-6">
                        <div className="flex items-center gap-2">
                          <div className={`w-2 h-2 rounded-full ${product.countInStock > 0 ? "bg-green-500" : "bg-red-500 animate-pulse"}`} />
                          <span className={`text-[10px] font-black uppercase ${product.countInStock > 0 ? "text-gray-400" : "text-red-500"}`}>
                            {product.countInStock > 0 ? `${product.countInStock} UNITS` : "DEPLETED"}
                          </span>
                        </div>
                      </td>
                      <td className="px-8 py-6">
                        <div className="flex justify-end gap-3">
                          <Link 
                            to={`/admin/product/${product._id}/edit`} 
                            className="p-3 bg-white/5 rounded-xl hover:bg-white hover:text-black transition-all"
                          >
                            <Edit size={16} />
                          </Link>
                          <button 
                            disabled={deleteLoading === product._id}
                            onClick={() => deleteHandler(product._id)}
                            className="p-3 bg-white/5 rounded-xl hover:bg-red-500 transition-all disabled:opacity-50"
                          >
                            {deleteLoading === product._id ? <Loader2 className="animate-spin" size={16} /> : <Trash2 size={16} />}
                          </button>
                        </div>
                      </td>
                    </motion.tr>
                  ))}
                </AnimatePresence>
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;