import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import Chatbot from '../ui/Chatbot';
import { motion } from 'framer-motion';

const MainLayout = () => {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-dark transition-colors duration-300">
      <Navbar />
      <motion.main 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0 }}
        className="container mx-auto px-4 py-8"
      >
        <Outlet /> 
      </motion.main>
      <Chatbot />
      <Footer />
    </div>
  );
};

export default MainLayout;