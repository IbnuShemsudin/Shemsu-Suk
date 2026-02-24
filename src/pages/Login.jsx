import { motion } from 'framer-motion';
import { Mail, Lock, ArrowRight, Github } from 'lucide-react';
import { Link } from 'react-router-dom';

const Login = () => {
  return (
    <div className="min-h-[80vh] flex items-center justify-center">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white dark:bg-gray-900 w-full max-w-5xl rounded-3xl overflow-hidden shadow-2xl flex border border-gray-100 dark:border-gray-800"
      >
        {/* Left Side: Form */}
        <div className="flex-1 p-8 md:p-16">
          <h2 className="text-3xl font-black mb-2">Welcome Back</h2>
          <p className="text-gray-500 mb-8 text-sm">Sign in to access your AI-curated wishlist.</p>
          
          <form className="space-y-5">
            <div>
              <label className="block text-xs font-bold uppercase tracking-widest text-gray-400 mb-2">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                <input type="email" placeholder="name@company.com" className="w-full bg-gray-50 dark:bg-gray-800 border-none rounded-2xl py-4 pl-12 pr-4 outline-none focus:ring-2 focus:ring-primary/20 transition-all" />
              </div>
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-widest text-gray-400 mb-2">Password</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                <input type="password" placeholder="••••••••" className="w-full bg-gray-50 dark:bg-gray-800 border-none rounded-2xl py-4 pl-12 pr-4 outline-none focus:ring-2 focus:ring-primary/20 transition-all" />
              </div>
            </div>
            
            <button className="w-full bg-primary text-white font-bold py-4 rounded-2xl hover:opacity-90 transition-opacity flex items-center justify-center gap-2">
              Sign In <ArrowRight size={18} />
            </button>
          </form>

          <div className="mt-8 flex items-center gap-4 text-gray-400">
            <div className="h-px flex-1 bg-gray-100 dark:bg-gray-800"></div>
            <span className="text-xs uppercase font-bold">Or continue with</span>
            <div className="h-px flex-1 bg-gray-100 dark:bg-gray-800"></div>
          </div>

          <button className="w-full mt-6 bg-gray-50 dark:bg-gray-800 text-gray-700 dark:text-gray-200 font-bold py-4 rounded-2xl flex items-center justify-center gap-2 border border-gray-100 dark:border-gray-700 hover:bg-gray-100 transition-colors">
            <Github size={20} /> Github
          </button>

          <p className="mt-8 text-center text-sm text-gray-500">
            Don't have an account? <Link to="/register" className="text-primary font-bold">Join Shemsu</Link>
          </p>
        </div>

        {/* Right Side: Visual Section */}
        <div className="hidden lg:flex flex-1 bg-primary relative p-16 items-end">
          <div className="absolute inset-0 opacity-20" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")` }}></div>
          <div className="relative z-10 text-white">
            <h3 className="text-4xl font-black leading-tight">Smart. <br />Seamless. <br />Shemsu.</h3>
            <p className="mt-4 text-white/80 font-medium italic">"The AI accurately predicted my style preference. 10/10 experience." — Ibnu S.</p>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Login;