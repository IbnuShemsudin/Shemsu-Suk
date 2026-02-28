import { Navigate } from 'react-router-dom';

const AdminRoute = ({ children }) => {
  const userInfo = localStorage.getItem('userInfo') 
    ? JSON.parse(localStorage.getItem('userInfo')) 
    : null;

  // Check if user exists AND is an admin
  return userInfo && userInfo.isAdmin ? children : <Navigate to="/login" />;
};

export default AdminRoute;