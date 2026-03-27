import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';
import { LogIn, Mail, Lock, Loader2, ArrowRight } from 'lucide-react';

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
      // ✅ Using 127.0.0.1 to match the backend '0.0.0.0' binding
      const response = await fetch('http://127.0.0.1:5000/api/users/login', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Accept': 'application/json' 
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        // This catches the "Invalid email" or "Route not found" JSON messages
        throw new Error(data.message || 'Neural Handshake Failed');
      }

      // Success: Save user data/token and redirect
      login(data);
      navigate('/shop');
    } catch (err) {
      // Gracefully handle the "Unexpected token <" if the server still sends HTML
      const displayError = err.message.includes('<!DOCTYPE') 
        ? 'Neural Link Mismatch: Server returned HTML instead of JSON.' 
        : err.message;
      
      setError(displayError);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center py-12 px-4">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md bg-white dark:bg-gray-900 p-10 rounded-[2.5rem] shadow-2xl border border-gray-100 dark:border-gray-800"
      >
        <div className="mb-8">
          <h2 className="text-3xl font-black mb-2 tracking-tighter uppercase italic">
            Welcome to <span className="text-primary">Shemsu.</span>
          </h2>
          <p className="text-gray-500 font-medium">Access your neural dashboard.</p>
        </div>

        {error && (
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            className="bg-red-500/10 border border-red-500/20 text-red-600 p-4 rounded-2xl mb-6 text-xs font-bold uppercase tracking-widest text-center"
          >
            {error}
          </motion.div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="relative group">
            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-primary transition-colors" size={20} />
            <input 
              type="email" placeholder="Email Address" required
              className="w-full bg-gray-50 dark:bg-gray-800 py-4 pl-12 pr-4 rounded-2xl outline-none focus:ring-2 focus:ring-primary/20 transition-all font-medium text-sm"
              value={email} onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="relative group">
            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-primary transition-colors" size={20} />
            <input 
              type="password" placeholder="Passcode" required
              className="w-full bg-gray-50 dark:bg-gray-800 py-4 pl-12 pr-4 rounded-2xl outline-none focus:ring-2 focus:ring-primary/20 transition-all font-medium text-sm"
              value={password} onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button 
            type="submit" disabled={loading}
            className="w-full bg-primary text-white py-4 rounded-2xl font-black flex items-center justify-center gap-3 hover:scale-[1.02] shadow-lg shadow-primary/25 active:scale-95 transition-all disabled:opacity-50 mt-4 uppercase text-xs tracking-widest"
          >
            {loading ? <Loader2 className="animate-spin" /> : <LogIn size={20} />}
            {loading ? 'Authenticating...' : 'Initiate Login'}
          </button>
        </form>

        <p className="mt-8 text-center text-[10px] font-bold text-gray-400 uppercase tracking-widest">
          New to the system? <Link to="/register" className="text-primary hover:underline underline-offset-4">Register</Link>
        </p>
      </motion.div>
    </div>
  );
};

export default Login;