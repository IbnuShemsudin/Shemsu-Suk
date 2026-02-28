import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Save, Sparkles, Image as ImageIcon } from 'lucide-react';

const CreateProduct = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    price: 0,
    image: '',
    brand: 'Shemsu Tech',
    category: 'Electronics',
    countInStock: 0,
    description: '',
    aiTags: ''
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Convert comma-separated string back to array for the backend
    const processedData = {
      ...formData,
      aiTags: formData.aiTags.split(',').map(tag => tag.trim())
    };

    try {
      const token = localStorage.getItem('userInfo') ? JSON.parse(localStorage.getItem('userInfo')).token : null;
      
      const res = await fetch('http://localhost:5000/api/products', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(processedData)
      });

      if (res.ok) {
        navigate('/admin/dashboard');
      } else {
        alert("Initialization Failed: Check Admin Clearance");
      }
    } catch (err) {
      console.error("Neural Sync Error:", err);
    }
  };

  return (
    <div className="pt-32 px-4 md:px-20 pb-20 min-h-screen bg-[#050505] text-white">
      <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-gray-500 hover:text-white mb-8 transition-colors">
        <ArrowLeft size={20} /> BACK TO COMMAND
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        {/* --- FORM SIDE --- */}
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
          <h1 className="text-4xl font-black tracking-tighter mb-2">INITIALIZE <span className="text-primary">PRODUCT</span></h1>
          <p className="text-gray-500 mb-10">Register a new masterpiece into the Shemsu Cluster.</p>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-2 gap-6">
              <div className="flex flex-col gap-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-gray-500">Masterpiece Name</label>
                <input type="text" required value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} className="bg-white/5 border border-white/10 p-4 rounded-xl focus:ring-2 focus:ring-primary outline-none" placeholder="e.g. Quantum Link" />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-gray-500">Price (USD)</label>
                <input type="number" required value={formData.price} onChange={(e) => setFormData({...formData, price: e.target.value})} className="bg-white/5 border border-white/10 p-4 rounded-xl focus:ring-2 focus:ring-primary outline-none" />
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-[10px] font-black uppercase tracking-widest text-gray-500">Image Source (URL)</label>
              <input type="text" required value={formData.image} onChange={(e) => setFormData({...formData, image: e.target.value})} className="bg-white/5 border border-white/10 p-4 rounded-xl focus:ring-2 focus:ring-primary outline-none" placeholder="https://unsplash.com/..." />
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div className="flex flex-col gap-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-gray-500">Category</label>
                <select value={formData.category} onChange={(e) => setFormData({...formData, category: e.target.value})} className="bg-white/5 border border-white/10 p-4 rounded-xl outline-none focus:ring-2 focus:ring-primary">
                  <option value="Electronics" className="bg-black">Electronics</option>
                  <option value="Apparel" className="bg-black">Apparel</option>
                  <option value="Accessories" className="bg-black">Accessories</option>
                  <option value="Wellness" className="bg-black">Wellness</option>
                </select>
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-gray-500">Stock Count</label>
                <input type="number" required value={formData.countInStock} onChange={(e) => setFormData({...formData, countInStock: e.target.value})} className="bg-white/5 border border-white/10 p-4 rounded-xl focus:ring-2 focus:ring-primary outline-none" />
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-[10px] font-black uppercase tracking-widest text-gray-500">Neural Description</label>
              <textarea rows="4" required value={formData.description} onChange={(e) => setFormData({...formData, description: e.target.value})} className="bg-white/5 border border-white/10 p-4 rounded-xl focus:ring-2 focus:ring-primary outline-none resize-none" placeholder="Describe the aesthetic..." />
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-[10px] font-black uppercase tracking-widest text-gray-500 flex items-center gap-2">
                AI Tags <Sparkles size={12} className="text-primary" />
              </label>
              <input type="text" value={formData.aiTags} onChange={(e) => setFormData({...formData, aiTags: e.target.value})} className="bg-white/5 border border-white/10 p-4 rounded-xl focus:ring-2 focus:ring-primary outline-none" placeholder="minimalist, tech, futuristic (comma separated)" />
            </div>

            <button type="submit" className="w-full bg-primary text-white py-5 rounded-2xl font-black flex items-center justify-center gap-2 hover:bg-white hover:text-black transition-all shadow-xl shadow-primary/20">
              <Save size={20} /> COMMENCE INITIALIZATION
            </button>
          </form>
        </motion.div>

        {/* --- PREVIEW SIDE --- */}
        <div className="hidden lg:flex flex-col justify-center items-center">
          <div className="text-center mb-8">
             <p className="text-[10px] font-black text-primary tracking-[0.4em] uppercase">Visual Preview</p>
          </div>
          <div className="w-80 h-[500px] border border-white/10 rounded-[3rem] bg-gradient-to-b from-white/5 to-transparent overflow-hidden relative group">
            {formData.image ? (
              <img src={formData.image} className="w-full h-full object-cover opacity-50 group-hover:opacity-100 transition-opacity" alt="Preview" />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center text-gray-700">
                <ImageIcon size={64} strokeWidth={1} />
                <p className="mt-4 font-bold uppercase tracking-tighter">No Data Detected</p>
              </div>
            )}
            <div className="absolute bottom-8 left-8 right-8">
              <p className="text-xs font-black text-primary uppercase mb-2">{formData.category || 'CATEGORY'}</p>
              <h3 className="text-2xl font-bold truncate">{formData.name || 'Product Name'}</h3>
              <p className="text-xl font-mono text-gray-400 mt-2">${formData.price}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreateProduct;