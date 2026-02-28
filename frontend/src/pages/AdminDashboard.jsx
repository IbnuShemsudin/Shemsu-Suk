import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Plus, Edit, Trash2, Package, Search, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';

const AdminDashboard = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch('http://localhost:5000/api/products');
        const data = await res.json();
        setProducts(data);
      } catch (err) {
        console.error("Dashboard Sync Failed", err);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  const deleteHandler = async (id) => {
    if (window.confirm("Terminate this product data?")) {
      // Add your delete API logic here later
      console.log("Deleting product:", id);
    }
  };

  return (
    <div className="pt-32 px-4 md:px-20 min-h-screen bg-[#050505] text-white">
      {/* HEADER */}
      <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
        <div>
          <h1 className="text-5xl font-black tracking-tighter">NEURAL <span className="text-primary">COMMAND</span></h1>
          <p className="text-gray-500 font-medium mt-2">Inventory Management & Product Control</p>
        </div>
        <Link to="/admin/product/create" className="bg-white text-black px-8 py-4 rounded-2xl font-black flex items-center gap-2 hover:bg-primary hover:text-white transition-all">
          <Plus size={20} /> INITIALIZE NEW PRODUCT
        </Link>
      </div>

      {/* STATS PREVIEW */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        {[
          { label: "Total Inventory", value: products.length, icon: <Package className="text-primary" /> },
          { label: "Out of Stock", value: products.filter(p => p.countInStock === 0).length, icon: <Trash2 className="text-red-500" /> },
          { label: "Neural Tags Active", value: "84", icon: <Search className="text-accent" /> }
        ].map((stat, i) => (
          <div key={i} className="bg-white/5 border border-white/10 p-6 rounded-[2rem] flex items-center justify-between">
            <div>
              <p className="text-xs font-bold text-gray-500 uppercase tracking-widest">{stat.label}</p>
              <p className="text-3xl font-black mt-1">{stat.value}</p>
            </div>
            <div className="p-4 bg-white/5 rounded-2xl">{stat.icon}</div>
          </div>
        ))}
      </div>

      {/* PRODUCT TABLE */}
      <div className="bg-white/5 border border-white/10 rounded-[2.5rem] overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-white/10 bg-white/5 text-gray-400 text-xs font-black uppercase tracking-widest">
              <th className="px-8 py-6">Product</th>
              <th className="px-8 py-6">Category</th>
              <th className="px-8 py-6">Price</th>
              <th className="px-8 py-6">Stock</th>
              <th className="px-8 py-6 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.map((product) => (
              <tr key={product._id} className="border-b border-white/5 hover:bg-white/[0.02] transition-colors group">
                <td className="px-8 py-6 flex items-center gap-4">
                  <img src={product.image} alt="" className="w-12 h-12 rounded-xl object-cover grayscale group-hover:grayscale-0 transition-all" />
                  <span className="font-bold">{product.name}</span>
                </td>
                <td className="px-8 py-6">
                  <span className="px-3 py-1 bg-white/10 rounded-full text-[10px] font-black uppercase">{product.category}</span>
                </td>
                <td className="px-8 py-6 font-mono text-primary">${product.price}</td>
                <td className="px-8 py-6">
                  <span className={product.countInStock > 0 ? "text-white" : "text-red-500 font-bold"}>
                    {product.countInStock}
                  </span>
                </td>
                <td className="px-8 py-6">
                  <div className="flex justify-end gap-3">
                    <button className="p-3 bg-white/5 rounded-xl hover:bg-blue-500 transition-colors">
                      <Edit size={18} />
                    </button>
                    <button 
                      onClick={() => deleteHandler(product._id)}
                      className="p-3 bg-white/5 rounded-xl hover:bg-red-500 transition-colors"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminDashboard;