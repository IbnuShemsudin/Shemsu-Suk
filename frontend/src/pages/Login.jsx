import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';
import { LogIn, Mail, Lock, Loader2 } from 'lucide-react';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await fetch('http://localhost:5000/api/users/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (!response.ok) throw new Error(data.message || 'Login failed');

      // 1. Save to global state (Context/LocalStorage)
      login(data); 

      // 2. Intelligent Redirect based on User Role
      if (data.isAdmin) {
        navigate('/admin/dashboard'); // Send admins to command center
      } else {
        navigate('/shop'); // Send customers to the store
      }

    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md bg-white dark:bg-[#0a0a0a] p-10 rounded-[2.5rem] shadow-2xl border border-gray-100 dark:border-white/5"
      >
        <div className="mb-10 text-center">
          <h2 className="text-4xl font-black tracking-tighter mb-2 italic">SHEMSU <span className="text-primary">SUK</span></h2>
          <p className="text-gray-500 font-medium tracking-tight">Access your neural profile.</p>
        </div>

        {error && (
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-red-500/10 border border-red-500/20 text-red-500 p-4 rounded-2xl mb-6 text-xs font-bold uppercase tracking-widest text-center"
          >
            {error}
          </motion.div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="relative group">
            <Mail className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-primary transition-colors" size={18} />
            <input 
              type="email" placeholder="Neural ID (Email)" required
              className="w-full bg-gray-50 dark:bg-white/5 py-5 pl-14 pr-4 rounded-2xl outline-none border border-transparent focus:border-primary/30 focus:ring-4 focus:ring-primary/5 transition-all text-sm font-medium"
              value={email} onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="relative group">
            <Lock className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-primary transition-colors" size={18} />
            <input 
              type="password" placeholder="Passcode" required
              className="w-full bg-gray-50 dark:bg-white/5 py-5 pl-14 pr-4 rounded-2xl outline-none border border-transparent focus:border-primary/30 focus:ring-4 focus:ring-primary/5 transition-all text-sm font-medium"
              value={password} onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button 
            type="submit" disabled={loading}
            className="w-full bg-dark dark:bg-primary text-white py-5 rounded-2xl font-black flex items-center justify-center gap-3 hover:shadow-xl hover:shadow-primary/20 active:scale-95 transition-all disabled:opacity-50 mt-4"
          >
            {loading ? <Loader2 className="animate-spin" /> : <LogIn size={20} />}
            {loading ? 'AUTHENTICATING...' : 'INITIATE LOGIN'}
          </button>
        </form>

        <div className="mt-10 pt-8 border-t border-gray-100 dark:border-white/5 text-center">
          <p className="text-xs font-bold text-gray-500 uppercase tracking-widest">
            New to the cluster? <Link to="/register" className="text-primary hover:underline ml-1">Create Account</Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
};

export default Login;