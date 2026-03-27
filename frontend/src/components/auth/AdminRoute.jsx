import { Navigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const AdminRoute = ({ children }) => {
  const { userInfo, loading } = useAuth();

  // 1. Wait for the 'Neural Link' to establish (Check localStorage)
  if (loading) {
    return null; // Or a loading spinner
  }

  // 2. Strict check for Admin status
  if (userInfo && userInfo.isAdmin) {
    return children;
  }

  // 3. Kick unauthorized users to the shop
  return <Navigate to="/shop" replace />;
};

export default AdminRoute;