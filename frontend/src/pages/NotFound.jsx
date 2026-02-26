import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Ghost } from 'lucide-react';

const NotFound = () => (
  <div className="h-[70vh] flex flex-col items-center justify-center text-center">
    <motion.div 
      animate={{ y: [0, -20, 0] }} 
      transition={{ repeat: Infinity, duration: 3 }}
      className="text-primary mb-6"
    >
      <Ghost size={80} />
    </motion.div>
    <h1 className="text-4xl font-black mb-4">Lost in the Neural Net?</h1>
    <p className="text-gray-500 mb-8 max-w-sm">The page you're looking for doesn't exist or has been moved by the AI.</p>
    <Link to="/" className="bg-dark dark:bg-white dark:text-dark text-white px-8 py-3 rounded-2xl font-bold">
      Back to Home
    </Link>
  </div>
);

export default NotFound;