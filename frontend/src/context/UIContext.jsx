import { createContext, useContext, useState } from 'react';

const UIContext = createContext();

export const UIProvider = ({ children }) => {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);

  const toggleCart = () => setIsCartOpen(!isCartOpen);
  const toggleChat = () => setIsChatOpen(!isChatOpen);

  return (
    <UIContext.Provider value={{ isCartOpen, setIsCartOpen, toggleCart, isChatOpen, toggleChat }}>
      {children}
    </UIContext.Provider>
  );
};

export const useUI = () => useContext(UIContext);