import { useState, useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { useAuth } from './context/AuthContext'; // 1. Added useAuth import

// Layout Components
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import CartDrawer from './components/layout/CartDrawer';
import Chatbot from './components/ui/Chatbot';

// Auth Wrapper & Pages
import ProtectedRoute from './components/auth/ProtectedRoute';
import AdminRoute from './components/auth/AdminRoute'; 
import Home from './pages/Home';
import Shop from './pages/Shop';
import ProductDetails from './pages/ProductDetails';
import Login from './pages/Login';
import Wishlist from './pages/Wishlist';
import Register from './pages/Register';
import Profile from './pages/Profile';
import Checkout from './pages/Checkout';
import TelebirrPayment from './pages/TelebirrPayment';
import AdminOrders from './pages/AdminOrders';

// Admin Pages
import AdminDashboard from './pages/AdminDashboard'; 
import CreateProduct from './pages/CreateProduct';   

function App() {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const location = useLocation();
  const { loading } = useAuth(); // 2. Destructure loading state

  // Scroll to top on every route change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  // 3. GLOBAL GUARD: If the app is checking localStorage, 
  // we return null to prevent route conflicts and "shaking."
  if (loading) return null;

  return (
    <div className="flex flex-col min-h-screen selection:bg-primary selection:text-white bg-white dark:bg-dark text-slate-900 dark:text-slate-100 transition-colors duration-300">
      <Navbar onOpenCart={() => setIsCartOpen(true)} />
      
      <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
      
      <main className="flex-grow container mx-auto px-4 py-8">
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            {/* Public Routes */}
            <Route path="/" element={<Home />} />
            <Route path="/shop" element={<Shop />} />
            <Route path="/product/:id" element={<ProductDetails />} />
            <Route path="/login" element={<Login />} />
            <Route path="/wishlist" element={<Wishlist />} />
            <Route path="/register" element={<Register />} />
            <Route path="/telebirr/:id" element={<TelebirrPayment />} />
            <Route path="/admin/orders" element={<AdminOrders />} />

            {/* Protected User Routes */}
            <Route 
              path="/profile" 
              element={
                <ProtectedRoute>
                  <Profile />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/checkout" 
              element={
                <ProtectedRoute>
                  <Checkout />
                </ProtectedRoute>
              } 
            />

            {/* --- ADMIN COMMAND ROUTES --- */}
            <Route 
              path="/admin/dashboard" 
              element={
                <AdminRoute>
                  <AdminDashboard />
                </AdminRoute>
              } 
            />
            <Route 
              path="/admin/product/create" 
              element={
                <AdminRoute>
                  <CreateProduct />
                </AdminRoute>
              } 
            />
          </Routes>
        </AnimatePresence>
      </main>

      <Chatbot />
      <Footer />
    </div>
  );
}

export default App;