import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, Send, Sparkles, Bot, User, Minimize2, Trash2, AlertCircle } from 'lucide-react';

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const [input, setInput] = useState('');
  const [error, setError] = useState(null);
  
  const [messages, setMessages] = useState(() => {
    const saved = localStorage.getItem('shemsu_chat');
    return saved ? JSON.parse(saved) : [
      { id: 1, text: "Salam! I'm your Shemsu Assistant. How can I help you with our collection today?", isBot: true }
    ];
  });

  const scrollRef = useRef(null);

  useEffect(() => {
    localStorage.setItem('shemsu_chat', JSON.stringify(messages));
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const quickActions = ["Track Order", "New Arrivals", "Sizing Guide", "Shipping Info"];

  const handleSend = async (textOverride = null) => {
    const messageText = textOverride || input;
    if (!messageText.trim() || isTyping) return;

    setError(null);
    const userMsg = { id: Date.now(), text: messageText, isBot: false };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    try {
      // API call to your Node.js backend
      const response = await fetch('http://127.0.0.1:5000/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          message: messageText,
          // Updated history mapping for Groq/Llama compatibility
          history: messages.slice(-6).map(m => ({ 
            role: m.isBot ? "assistant" : "user", 
            content: m.text 
          }))
        })
      });

      if (!response.ok) throw new Error("Server connection failed");

      const data = await response.json();
      
      setMessages(prev => [...prev, { 
        id: Date.now() + 1, 
        text: data.text, 
        isBot: true 
      }]);
    } catch (err) {
      setError("AI is temporarily offline. Please try again.");
      console.error("Chat Error:", err);
    } finally {
      setIsTyping(false);
    }
  };

  const clearChat = () => {
    setMessages([{ id: Date.now(), text: "Chat history cleared. How can I help?", isBot: true }]);
    localStorage.removeItem('shemsu_chat');
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="mb-4 w-[350px] sm:w-[400px] h-[600px] bg-white dark:bg-gray-900 shadow-2xl rounded-3xl overflow-hidden border border-gray-100 dark:border-gray-800 flex flex-col"
          >
            {/* Header */}
            <div className="bg-primary p-4 text-white flex justify-between items-center shadow-md">
              <div className="flex items-center gap-3">
                <div className="bg-white/20 p-2 rounded-xl"><Bot size={20} /></div>
                <div>
                  <h3 className="font-bold text-sm">Shemsu Assistant</h3>
                  <span className="text-[10px] opacity-80 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse"></span>
                    Groq Llama 3 Powered
                  </span>
                </div>
              </div>
              <div className="flex gap-1">
                <button onClick={clearChat} className="hover:bg-white/10 p-2 rounded-lg transition-colors"><Trash2 size={16} /></button>
                <button onClick={() => setIsOpen(false)} className="hover:bg-white/10 p-2 rounded-lg transition-colors"><Minimize2 size={18} /></button>
              </div>
            </div>

            {/* Chat Area */}
            <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50/30 dark:bg-transparent">
              {messages.map((msg) => (
                <motion.div key={msg.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className={`flex ${msg.isBot ? 'justify-start' : 'justify-end'}`}>
                  <div className={`flex gap-2 max-w-[85%] ${msg.isBot ? 'flex-row' : 'flex-row-reverse'}`}>
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${msg.isBot ? 'bg-primary/10 text-primary' : 'bg-accent/10 text-accent'}`}>
                      {msg.isBot ? <Sparkles size={14} /> : <User size={14} />}
                    </div>
                    <div className={`p-3 rounded-2xl text-sm ${msg.isBot ? 'bg-white dark:bg-gray-800 shadow-sm border border-gray-100 dark:border-gray-700' : 'bg-primary text-white'}`}>
                      {msg.text}
                    </div>
                  </div>
                </motion.div>
              ))}
              
              {isTyping && (
                <div className="flex gap-2 items-center text-gray-400 text-xs pl-10 animate-pulse">
                  <div className="flex gap-1">
                    <span className="w-1 h-1 bg-gray-400 rounded-full"></span>
                    <span className="w-1 h-1 bg-gray-400 rounded-full animate-bounce"></span>
                    <span className="w-1 h-1 bg-gray-400 rounded-full"></span>
                  </div>
                  Assistant is typing...
                </div>
              )}

              {error && (
                <div className="flex items-center gap-2 text-red-500 text-xs bg-red-50 dark:bg-red-900/20 p-2 rounded-lg">
                  <AlertCircle size={14} /> {error}
                </div>
              )}
            </div>

            {/* Quick Actions */}
            <div className="px-4 py-3 flex gap-2 overflow-x-auto no-scrollbar border-t border-gray-50 dark:border-gray-800">
              {quickActions.map(action => (
                <button 
                  key={action}
                  onClick={() => handleSend(action)}
                  className="whitespace-nowrap bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-300 px-3 py-1.5 rounded-full text-xs hover:border-primary border border-gray-200 dark:border-gray-700 transition-all active:scale-95"
                >
                  {action}
                </button>
              ))}
            </div>

            {/* Input Area */}
            <div className="p-4 bg-white dark:bg-gray-900 border-t border-gray-100 dark:border-gray-800">
              <div className="relative flex items-center">
                <input
                  type="text"
                  value={input}
                  disabled={isTyping}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                  placeholder={isTyping ? "Please wait..." : "Ask me anything..."}
                  className="w-full bg-gray-100 dark:bg-gray-800 rounded-2xl py-3 pl-4 pr-12 text-sm focus:ring-2 focus:ring-primary/20 outline-none transition-all dark:text-white disabled:opacity-50"
                />
                <button 
                  disabled={isTyping}
                  onClick={() => handleSend()}
                  className="absolute right-2 p-2 bg-primary text-white rounded-xl hover:opacity-90 transition-all disabled:grayscale"
                >
                  <Send size={16} />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        layout
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className="bg-primary text-white p-4 rounded-2xl shadow-2xl flex items-center gap-2"
      >
        {isOpen ? <Minimize2 /> : <MessageSquare />}
        {!isOpen && <span className="font-bold text-sm">Chat with Shemsu AI</span>}
      </motion.button>
    </div>
  );
};

export default Chatbot;