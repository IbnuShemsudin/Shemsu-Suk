import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';
import { 
  Loader2, ArrowLeft, Upload, X, Type, DollarSign, Layers, Hash, Info, Tag 
} from 'lucide-react';

const CreateProduct = () => {
  const [formData, setFormData] = useState({
    name: '',
    price: '',
    image: '',
    brand: '',
    category: 'Electronics',
    countInStock: '',
    description: '',
    aiTags: ''
  });
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const { userInfo } = useAuth(); 
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const processUpload = async (file) => {
    // 1. Ensure we have a file
    if (!file) return;

    // 2. Debug: If you see "undefined" here, we are passing the wrong object
    console.log("File Type Detected:", file.type);

    // 3. Validation Check
    if (!file.type || !file.type.startsWith('image/')) {
      alert('Please upload an image file only.');
      return;
    }

    const uploadData = new FormData();
    uploadData.append('image', file); 

    setUploading(true);
    try {
      const res = await fetch('http://127.0.0.1:5000/api/upload', {
        method: 'POST',
        body: uploadData,
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Neural upload rejected');
      
      setFormData((prev) => ({ ...prev, image: data.image }));
    } catch (err) {
      alert('Asset upload failed: ' + err.message);
    } finally {
      setUploading(false);
      setIsDragging(false);
    }
  };

  // ✅ FIXED: Extract the first file from the FileList
 const uploadFileHandler = (e) => {
  const file = e.target.files && e.target.files.length > 0 ? e.target.files[0] : null; 
  if (file) processUpload(file);
};

  const onDragOver = (e) => { e.preventDefault(); e.stopPropagation(); setIsDragging(true); };
  const onDragLeave = (e) => { e.preventDefault(); e.stopPropagation(); setIsDragging(false); };
  
  // ✅ FIXED: Extract the first file from the DataTransfer
 const onDrop = (e) => {
  e.preventDefault(); 
  e.stopPropagation();
  setIsDragging(false);

  const file =
    e.dataTransfer.files && e.dataTransfer.files.length > 0
      ? e.dataTransfer.files[0]
      : null;

  if (file) processUpload(file);
};

  const clearImage = () => setFormData({ ...formData, image: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!userInfo || !userInfo.token) {
      alert('Unauthorized: No token found. Please log in again.');
      return;
    }

    if (!formData.image) {
      alert('Please upload an image before deploying asset.');
      return;
    }

    setLoading(true);
    try {
      const tagsArray = formData.aiTags 
        ? formData.aiTags.split(',').map((tag) => tag.trim()) 
        : [];

      const productData = {
        ...formData,
        price: Number(formData.price),
        countInStock: Number(formData.countInStock),
        aiTags: tagsArray
      };

      const res = await fetch('http://127.0.0.1:5000/api/products', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${userInfo.token}` 
        },
        body: JSON.stringify(productData)
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Neural creation rejected.');
      navigate('/admin/dashboard');
    } catch (err) {
      alert(err.message);
    } finally {
      setLoading(false);
    }
  };

  const NeuralInput = ({ icon: Icon, label, name, ...props }) => (
    <div className="space-y-2">
      <label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-500 flex items-center gap-2">
        <Icon size={12} className="text-primary" /> {label}
      </label>
      <input
        name={name}
        {...props}
        onChange={handleChange}
        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:border-primary focus:outline-none transition-all placeholder:text-gray-700"
      />
    </div>
  );

  return (
    <div className="pt-32 px-4 md:px-20 min-h-screen bg-[#050505] text-white font-sans">
      <motion.button
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-gray-500 hover:text-primary transition-colors mb-8 text-sm font-bold uppercase tracking-widest"
      >
        <ArrowLeft size={16} /> Return to Command
      </motion.button>

      <div className="max-w-5xl mx-auto">
        <h1 className="text-5xl font-black tracking-tighter mb-12 italic">
          INITIALIZE <span className="text-primary">ASSET</span>
        </h1>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Left Column: Image Logic */}
          <div className="space-y-6">
            <div
              onDragOver={onDragOver}
              onDragLeave={onDragLeave}
              onDrop={onDrop}
              className={`relative group border-2 border-dashed transition-all rounded-[2.5rem] p-4 ${
                isDragging ? 'border-primary bg-primary/5 scale-[1.02]' : 'border-white/10 bg-white/5'
              }`}
            >
              {!formData.image ? (
                <div className="py-12 flex flex-col items-center justify-center text-center">
                  <div className="p-4 bg-primary/10 rounded-2xl mb-4 text-primary">
                    {uploading ? <Loader2 className="animate-spin" size={32} /> : <Upload size={32} />}
                  </div>
                  <p className="text-sm font-bold">DRAG ASSET HERE</p>
                  <label className="mt-4 cursor-pointer px-6 py-2 bg-white/10 rounded-xl hover:bg-white/20 text-[10px] font-black uppercase transition-all">
                    Browse Files
                    <input type="file" className="hidden" onChange={uploadFileHandler} accept="image/*" />
                  </label>
                </div>
              ) : (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="relative">
                  <button onClick={clearImage} type="button" className="absolute top-4 right-4 z-10 p-2 bg-red-500/20 text-red-500 rounded-full hover:bg-red-500 transition-all">
                    <X size={16} />
                  </button>
                  <img
                    src={formData.image.startsWith('http') ? formData.image : `http://127.0.0.1:5000${formData.image}`}
                    className="w-full h-80 object-cover rounded-[1.5rem] border border-white/10 shadow-2xl"
                    alt="Preview"
                  />
                </motion.div>
              )}
            </div>
            <NeuralInput icon={Type} label="Asset Name" name="name" value={formData.name} required />
            <NeuralInput icon={Tag} label="Brand" name="brand" value={formData.brand} required />
          </div>

          {/* Right Column: Form Fields */}
          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <NeuralInput icon={DollarSign} label="Price" name="price" type="number" value={formData.price} required />
              <NeuralInput icon={Hash} label="Inventory" name="countInStock" type="number" value={formData.countInStock} required />
            </div>
            <NeuralInput icon={Layers} label="Category" name="category" value={formData.category} />
            <NeuralInput icon={Tag} label="AI Tags" name="aiTags" value={formData.aiTags} placeholder="smart, tech, 2024" />
            
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-500 flex items-center gap-2">
                <Info size={12} className="text-primary" /> Description
              </label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                rows="4"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:border-primary focus:outline-none transition-all placeholder:text-gray-700"
              />
            </div>

            <button
              type="submit"
              disabled={loading || uploading}
              className="w-full py-4 bg-primary text-black font-black uppercase italic tracking-tighter hover:bg-white transition-all disabled:opacity-50"
            >
              {loading ? <Loader2 className="animate-spin mx-auto" size={24} /> : 'DEPLOY ASSET'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateProduct;