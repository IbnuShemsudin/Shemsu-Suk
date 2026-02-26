import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [userInfo, setUserInfo] = useState(null);

  useEffect(() => {
    // Check if user data exists in local storage on load
    const savedUser = localStorage.getItem('shemsu_user');
    if (savedUser) setUserInfo(JSON.parse(savedUser));
  }, []);

  const login = (data) => {
    setUserInfo(data);
    localStorage.setItem('shemsu_user', JSON.stringify(data));
  };

  const logout = () => {
    setUserInfo(null);
    localStorage.removeItem('shemsu_user');
  };

  return (
    <AuthContext.Provider value={{ userInfo, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);