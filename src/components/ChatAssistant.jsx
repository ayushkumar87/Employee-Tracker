import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  MessageCircle, 
  X, 
  Send, 
  Mic, 
  Sparkles, 
  BrainCircuit, 
  Zap, 
  Gift, 
  Calendar, 
  TrendingUp,
  User,
  MoreVertical
} from 'lucide-react';
import { getGeminiResponse } from '../services/geminiService';
import { useAuth } from '../context/AuthContext';

const quickReplies = [
  { text: 'Check my points', icon: Zap },
  { text: 'Redeem rewards', icon: Gift },
  { text: 'Attendance help', icon: Calendar },
  { text: 'Improve my score', icon: TrendingUp },
];

const ChatAssistant = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { user } = useAuth();
  const firstName = user?.name ? user.name.split(' ')[0] : 'there';
  const [messages, setMessages] = useState([
    { id: 1, text: `Hello ${firstName}! I'm your RewardAI Assistant. How can I help you today?`, sender: 'ai', time: '12:00 PM' }
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSend = (text) => {
    if (!text.trim()) return;

    const newMessage = {
      id: Date.now(),
      text: text,
      sender: 'user',
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, newMessage]);
    setInputText('');
    setIsTyping(true);

    // Real AI Response from Gemini
    const fetchAIResponse = async () => {
      const history = messages.slice(-5); // Send last 5 messages for context
      const aiText = await getGeminiResponse(text, history, user?.name || 'Employee');

      const aiResponse = {
        id: Date.now() + 1,
        text: aiText,
        sender: 'ai',
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, aiResponse]);
      setIsTyping(false);
    };

    fetchAIResponse();
  };

  return (
    <>
      {/* Floating Toggle Button */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-8 right-8 z-[500] w-16 h-16 gradient-btn rounded-2xl flex items-center justify-center text-white shadow-2xl shadow-emerald-500/30"
      >
        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.div key="close" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }}>
              <X size={28} />
            </motion.div>
          ) : (
            <motion.div key="open" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }}>
              <MessageCircle size={28} />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 100, scale: 0.9, transformOrigin: 'bottom right' }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 100, scale: 0.9 }}
            className="fixed bottom-28 right-8 z-[500] w-[400px] max-w-[90vw] h-[600px] bg-white rounded-[2.5rem] shadow-2xl shadow-gray-900/10 border border-gray-100 flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="p-6 bg-gray-900 text-white flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="relative">
                  <div className="w-12 h-12 rounded-2xl bg-emerald-500 flex items-center justify-center shadow-lg shadow-emerald-500/20">
                    <BrainCircuit size={24} />
                  </div>
                  <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-emerald-500 rounded-full border-4 border-gray-900 animate-pulse"></div>
                </div>
                <div>
                  <h3 className="font-bold text-sm">RewardAI Assistant</h3>
                  <p className="text-[10px] text-emerald-400 font-bold uppercase tracking-widest">Always Online</p>
                </div>
              </div>
              <button className="p-2 hover:bg-white/10 rounded-xl transition-all">
                <MoreVertical size={20} className="text-gray-400" />
              </button>
            </div>

            {/* Message Area */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6 scrollbar-hide">
              {messages.map((msg) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  className={`flex ${msg.sender === 'ai' ? 'justify-start' : 'justify-end'}`}
                >
                  <div className={`max-w-[80%] space-y-1 ${msg.sender === 'ai' ? 'items-start' : 'items-end flex flex-col'}`}>
                    <div className={`p-4 rounded-2xl text-sm leading-relaxed ${
                      msg.sender === 'ai' 
                        ? 'bg-gray-50 text-gray-800 rounded-tl-none border border-gray-100' 
                        : 'gradient-btn text-white rounded-tr-none shadow-lg shadow-emerald-600/10'
                    }`}>
                      {msg.text}
                    </div>
                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest px-1">{msg.time}</span>
                  </div>
                </motion.div>
              ))}

              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-gray-50 p-4 rounded-2xl rounded-tl-none border border-gray-100 flex gap-1 items-center">
                    <motion.div animate={{ opacity: [0.3, 1, 0.3] }} transition={{ repeat: Infinity, duration: 1 }} className="w-1.5 h-1.5 bg-gray-400 rounded-full" />
                    <motion.div animate={{ opacity: [0.3, 1, 0.3] }} transition={{ repeat: Infinity, duration: 1, delay: 0.2 }} className="w-1.5 h-1.5 bg-gray-400 rounded-full" />
                    <motion.div animate={{ opacity: [0.3, 1, 0.3] }} transition={{ repeat: Infinity, duration: 1, delay: 0.4 }} className="w-1.5 h-1.5 bg-gray-400 rounded-full" />
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Quick Replies */}
            <div className="px-6 py-2 flex gap-2 overflow-x-auto scrollbar-hide whitespace-nowrap">
              {quickReplies.map((reply) => (
                <button
                  key={reply.text}
                  onClick={() => handleSend(reply.text)}
                  className="px-4 py-2 bg-white border border-gray-100 rounded-xl text-[10px] font-bold text-gray-500 hover:border-emerald-500 hover:text-emerald-600 transition-all flex items-center gap-2"
                >
                  <reply.icon size={12} /> {reply.text}
                </button>
              ))}
            </div>

            {/* Input Area */}
            <div className="p-6 border-t border-gray-50">
              <form 
                onSubmit={(e) => { e.preventDefault(); handleSend(inputText); }}
                className="relative group"
              >
                <input 
                  type="text" 
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  placeholder="Ask me anything..."
                  className="w-full bg-gray-50 border border-gray-100 rounded-2xl py-4 pl-12 pr-12 text-sm focus:outline-none focus:ring-4 focus:ring-emerald-500/10 focus:bg-white focus:border-emerald-500 transition-all"
                />
                <button 
                  type="button"
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-emerald-600 transition-colors"
                >
                  <Mic size={20} />
                </button>
                <button 
                  type="submit"
                  disabled={!inputText.trim()}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-emerald-600 hover:scale-110 transition-transform disabled:opacity-30 disabled:hover:scale-100"
                >
                  <Send size={20} />
                </button>
              </form>
              <div className="mt-4 flex items-center justify-center gap-2 text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                <Sparkles size={12} className="text-amber-400" /> Powered by RewardAI GPT
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default ChatAssistant;
