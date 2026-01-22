import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Send, Bot, User, Loader2 } from 'lucide-react';
import { generateChatResponse } from '../services/geminiService';

const Contact: React.FC = () => {
  const [chatHistory, setChatHistory] = useState<{role: 'user' | 'bot', text: string}[]>([
    { role: 'bot', text: "Greetings. I am Ashik's automated assistant. Ask me anything about his skills or experience." }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [chatHistory]);

  const handleSendMessage = async () => {
    if (!input.trim() || loading) return;

    const userMessage = input;
    setInput('');
    setChatHistory(prev => [...prev, { role: 'user', text: userMessage }]);
    setLoading(true);

    // Context for AI
    const historyText = chatHistory.map(msg => `${msg.role === 'user' ? 'Visitor' : 'Assistant'}: ${msg.text}`);
    
    const response = await generateChatResponse(historyText, userMessage);
    
    setChatHistory(prev => [...prev, { role: 'bot', text: response }]);
    setLoading(false);
  };

  return (
    <section id="contact" className="py-20 bg-gradient-to-b from-black to-gray-900 text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold font-display mb-4">Start a <span className="text-cyan-400">Signal</span></h2>
          <p className="text-gray-400">Get in touch via form or talk to my AI agent.</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          
          {/* Standard Form */}
          <motion.div 
             initial={{ x: -50, opacity: 0 }}
             whileInView={{ x: 0, opacity: 1 }}
             viewport={{ once: true }}
             className="bg-gray-900/50 backdrop-blur-md p-8 rounded-2xl border border-gray-800"
          >
            <h3 className="text-2xl font-bold mb-6 font-display">Direct Transmission</h3>
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Identity</label>
                <input type="text" className="w-full bg-black/50 border border-gray-700 rounded-lg p-3 text-white focus:outline-none focus:border-cyan-500 transition-colors" placeholder="Your Name" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Frequency (Email)</label>
                <input type="email" className="w-full bg-black/50 border border-gray-700 rounded-lg p-3 text-white focus:outline-none focus:border-cyan-500 transition-colors" placeholder="email@domain.com" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Message Data</label>
                <textarea rows={4} className="w-full bg-black/50 border border-gray-700 rounded-lg p-3 text-white focus:outline-none focus:border-cyan-500 transition-colors" placeholder="Your project details..."></textarea>
              </div>
              <button className="w-full bg-cyan-600 hover:bg-cyan-500 text-white font-bold py-3 rounded-lg transition-colors font-display tracking-widest">
                SEND MESSAGE
              </button>
            </form>
          </motion.div>

          {/* AI Chat Interface */}
          <motion.div 
             initial={{ x: 50, opacity: 0 }}
             whileInView={{ x: 0, opacity: 1 }}
             viewport={{ once: true }}
             className="bg-black border border-cyan-500/30 rounded-2xl overflow-hidden flex flex-col h-[500px]"
          >
            <div className="bg-gray-900 p-4 border-b border-gray-800 flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <span className="font-display font-bold text-sm tracking-wider">AI ASSISTANT (V 1.0)</span>
              </div>
              <Bot className="w-5 h-5 text-cyan-400" />
            </div>

            <div className="flex-1 p-4 overflow-y-auto space-y-4 bg-black/80">
              {chatHistory.map((msg, idx) => (
                <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`flex items-start max-w-[80%] ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                    <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${msg.role === 'user' ? 'bg-purple-600 ml-2' : 'bg-cyan-600 mr-2'}`}>
                      {msg.role === 'user' ? <User size={14} /> : <Bot size={14} />}
                    </div>
                    <div className={`p-3 rounded-lg text-sm ${msg.role === 'user' ? 'bg-gray-800 text-gray-100' : 'bg-cyan-900/20 text-cyan-100 border border-cyan-500/20'}`}>
                      {msg.text}
                    </div>
                  </div>
                </div>
              ))}
              {loading && (
                 <div className="flex justify-start">
                    <div className="bg-cyan-900/20 p-3 rounded-lg flex items-center space-x-2">
                        <Loader2 className="w-4 h-4 animate-spin text-cyan-400" />
                        <span className="text-xs text-cyan-400">Processing...</span>
                    </div>
                 </div>
              )}
              <div ref={chatEndRef} />
            </div>

            <div className="p-4 bg-gray-900 border-t border-gray-800">
              <div className="flex space-x-2">
                <input 
                  type="text" 
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                  placeholder="Ask about Ashik..."
                  className="flex-1 bg-black border border-gray-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-cyan-500 text-sm"
                />
                <button 
                  onClick={handleSendMessage}
                  disabled={loading}
                  className="bg-cyan-600 hover:bg-cyan-500 text-white p-2 rounded-lg transition-colors disabled:opacity-50"
                >
                  <Send size={18} />
                </button>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
      
      {/* Footer */}
      <div className="mt-20 border-t border-gray-800 pt-8 text-center text-gray-500 text-sm">
        <p>© {new Date().getFullYear()} Ashik. Built with React, Three.js & Tailwind.</p>
      </div>
    </section>
  );
};

export default Contact;
