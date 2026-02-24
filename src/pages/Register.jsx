import { motion } from 'framer-motion';
import { User, Mail, Lock, ArrowRight, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';

const Register = () => {
  return (
    <div className="min-h-[80vh] flex items-center justify-center py-12">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white dark:bg-gray-900 w-full max-w-5xl rounded-[2.5rem] overflow-hidden shadow-2xl flex flex-row-reverse border border-gray-100 dark:border-gray-800"
      >
        {/* Right Side: Form */}
        <div className="flex-1 p-8 md:p-16">
          <div className="flex items-center gap-2 mb-8">
            <div className="h-1 w-12 bg-primary rounded-full"></div>
            <div className="h-1 w-12 bg-gray-200 dark:bg-gray-700 rounded-full"></div>
            <div className="h-1 w-12 bg-gray-200 dark:bg-gray-700 rounded-full"></div>
          </div>
          
          <h2 className="text-3xl font-black mb-2">Create Account</h2>
          <p className="text-gray-500 mb-8 text-sm font-medium">Join Shemsu and start your personalized journey.</p>
          
          <form className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="md:col-span-2">
              <label className="block text-xs font-bold uppercase tracking-widest text-gray-400 mb-2">Full Name</label>
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                <input type="text" placeholder="Ibnu Shemsudin" className="w-full bg-gray-50 dark:bg-gray-800 border-none rounded-2xl py-4 pl-12 pr-4 outline-none focus:ring-2 focus:ring-primary/20 transition-all" />
              </div>
            </div>
            
            <div className="md:col-span-2">
              <label className="block text-xs font-bold uppercase tracking-widest text-gray-400 mb-2">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                <input type="email" placeholder="name@example.com" className="w-full bg-gray-50 dark:bg-gray-800 border-none rounded-2xl py-4 pl-12 pr-4 outline-none focus:ring-2 focus:ring-primary/20 transition-all" />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-widest text-gray-400 mb-2">Password</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                <input type="password" placeholder="••••••••" className="w-full bg-gray-50 dark:bg-gray-800 border-none rounded-2xl py-4 pl-12 pr-4 outline-none focus:ring-2 focus:ring-primary/20 transition-all" />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-widest text-gray-400 mb-2">Confirm</label>
              <div className="relative">
                <ShieldCheck className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                <input type="password" placeholder="••••••••" className="w-full bg-gray-50 dark:bg-gray-800 border-none rounded-2xl py-4 pl-12 pr-4 outline-none focus:ring-2 focus:ring-primary/20 transition-all" />
              </div>
            </div>
            
            <button className="md:col-span-2 w-full bg-primary text-white font-bold py-4 rounded-2xl hover:opacity-90 transition-opacity flex items-center justify-center gap-2 mt-4 shadow-lg shadow-primary/20">
              Continue to Preferences <ArrowRight size={18} />
            </button>
          </form>

          <p className="mt-8 text-center text-sm text-gray-500 font-medium">
            Already have an account? <Link to="/login" className="text-primary font-bold">Sign In</Link>
          </p>
        </div>

        {/* Left Side: Visual/Info */}
        <div className="hidden lg:flex flex-1 bg-dark relative p-16 flex-col justify-between">
            <div className="absolute inset-0 overflow-hidden opacity-30">
                <div className="absolute -top-24 -left-24 w-96 h-96 bg-primary/30 rounded-full blur-[100px]"></div>
                <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-accent/30 rounded-full blur-[100px]"></div>
            </div>

            <div className="relative z-10">
                <div className="text-2xl font-black text-white tracking-tighter mb-12">
                    SHEMSU<span className="text-accent">.</span>
                </div>
                <div className="space-y-8">
                    {[
                        { title: "AI Stylist", desc: "Get recommendations tailored to your vibe." },
                        { title: "Early Access", desc: "Be the first to see our limited 3D-drops." },
                        { title: "Smart Checkout", desc: "Save your details for a 1-click experience." }
                    ].map((feature, i) => (
                        <div key={i} className="flex gap-4">
                            <div className="w-6 h-6 rounded-full bg-primary/20 border border-primary/40 flex items-center justify-center text-primary text-[10px] font-bold">
                                {i + 1}
                            </div>
                            <div>
                                <h4 className="text-white font-bold text-sm">{feature.title}</h4>
                                <p className="text-gray-500 text-xs">{feature.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <div className="relative z-10">
                <p className="text-gray-400 text-xs leading-relaxed">
                    By joining, you agree to our Terms of Service and the use of cookies for a personalized experience.
                </p>
            </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Register;