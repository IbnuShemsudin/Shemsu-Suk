import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [userInfo, setUserInfo] = useState(null);
  const [loading, setLoading] = useState(true); // 1. Added loading state

  useEffect(() => {
    const savedUser = localStorage.getItem('shemsu_user');
    if (savedUser) {
      setUserInfo(JSON.parse(savedUser));
    }
    setLoading(false); // 2. Mark checking as complete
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
    // 3. Pass loading through the provider
    <AuthContext.Provider value={{ userInfo, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);