import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { 
  Plus, 
  Edit3, 
  Trash2, 
  Package, 
  ExternalLink, 
  Search,
  AlertTriangle,
  CheckCircle
} from 'lucide-react';
import { Link } from 'react-router-dom';

const ProductList = () => {
  const { userInfo } = useAuth();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  const fetchProducts = async () => {
  try {
    // Changed localhost to 127.0.0.1
    const res = await fetch('http://127.0.0.1:5000/api/products'); 
    const data = await res.json();
    setProducts(data);
  } catch (err) {
    console.error("Data Acquisition Error:", err);
  } finally {
    setLoading(false);
  }
};

  useEffect(() => {
    fetchProducts();
  }, []);

  const deleteHandler = async (id) => {
    if (window.confirm('Terminate this product asset from the database?')) {
      try {
        const res = await fetch(`http://127.0.0.1:5000/api/products/${id}`, {
          method: 'DELETE',
          headers: { Authorization: `Bearer ${userInfo.token}` }
        });
        if (res.ok) fetchProducts();
      } catch (err) {
        console.error(err);
      }
    }
  };

  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="max-w-7xl mx-auto py-10 px-4">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-10">
        <div>
          <h1 className="text-4xl font-black tracking-tighter uppercase italic">Asset Inventory</h1>
          <p className="text-gray-500 font-bold text-sm">Managing {products.length} Neural Products</p>
        </div>
        
        <div className="flex w-full md:w-auto gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
            <input 
              type="text" 
              placeholder="Filter assets..."
              className="bg-gray-100 dark:bg-gray-800 border-none rounded-2xl py-3 pl-10 pr-4 text-sm focus:ring-2 focus:ring-primary/20 outline-none w-full"
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <Link 
            to="/admin/product/create" 
            className="bg-primary text-white p-3 md:px-6 md:py-3 rounded-2xl font-black text-sm flex items-center gap-2 hover:shadow-lg hover:shadow-primary/20 transition-all active:scale-95"
          >
            <Plus size={18} /> <span className="hidden md:inline">Inject New Asset</span>
          </Link>
        </div>
      </div>

      {/* Main Table Area */}
      <div className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-[2.5rem] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 dark:bg-gray-800/50 border-b border-gray-100 dark:border-gray-800">
                <th className="p-6 text-[10px] font-black uppercase tracking-widest text-gray-400">Preview</th>
                <th className="p-6 text-[10px] font-black uppercase tracking-widest text-gray-400">Identity</th>
                <th className="p-6 text-[10px] font-black uppercase tracking-widest text-gray-400">Category</th>
                <th className="p-6 text-[10px] font-black uppercase tracking-widest text-gray-400">Price</th>
                <th className="p-6 text-[10px] font-black uppercase tracking-widest text-gray-400">Stock Status</th>
                <th className="p-6 text-[10px] font-black uppercase tracking-widest text-gray-400 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50 dark:divide-gray-800">
              <AnimatePresence>
                {filteredProducts.map((product) => (
                  <motion.tr 
                    key={product._id}
                    layout
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="hover:bg-gray-50/50 dark:hover:bg-gray-800/20 transition-colors group"
                  >
                    <td className="p-6">
                      <div className="w-12 h-12 bg-gray-100 dark:bg-gray-800 rounded-xl overflow-hidden border border-gray-100 dark:border-gray-700">
                           <img
                              src={
                                product.image?.startsWith('http')
                                  ? product.image
                                  : `http://localhost:5000${product.image}`
                              }
                              alt={product.name}
                              className="w-full h-full object-cover"
                            />
                      </div>
                    </td>
                    <td className="p-6">
                      <p className="font-black text-sm leading-none">{product.name}</p>
                      <p className="text-[10px] text-gray-400 mt-1 font-mono uppercase">ID: {product._id.slice(-8)}</p>
                    </td>
                    <td className="p-6">
                      <span className="text-[10px] font-black uppercase tracking-tighter bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded text-gray-500">
                        {product.category}
                      </span>
                    </td>
                    <td className="p-6 font-black text-primary">${product.price.toFixed(2)}</td>
                    <td className="p-6">
                      {product.countInStock > 0 ? (
                        <div className="flex items-center gap-1.5 text-green-500 text-[10px] font-black uppercase">
                          <CheckCircle size={12} /> {product.countInStock} Units
                        </div>
                      ) : (
                        <div className="flex items-center gap-1.5 text-red-500 text-[10px] font-black uppercase">
                          <AlertTriangle size={12} /> Critical Depletion
                        </div>
                      )}
                    </td>
                    <td className="p-6 text-right">
                      <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <Link 
                          to={`/admin/product/${product._id}/edit`}
                          className="p-2 hover:bg-blue-50 dark:hover:bg-blue-500/10 text-blue-500 rounded-lg transition-colors"
                        >
                          <Edit3 size={16} />
                        </Link>
                        <button 
                          onClick={() => deleteHandler(product._id)}
                          className="p-2 hover:bg-red-50 dark:hover:bg-red-500/10 text-red-500 rounded-lg transition-colors"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </AnimatePresence>
            </tbody>
          </table>
        </div>
        
        {!loading && filteredProducts.length === 0 && (
          <div className="p-20 text-center">
            <Package className="mx-auto text-gray-200 mb-4" size={48} />
            <p className="text-gray-500 font-bold italic">No matching assets found in this sector.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductList;