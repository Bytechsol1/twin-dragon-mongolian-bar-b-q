import React, { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send, Loader2, Sparkles } from 'lucide-react';
import { GoogleGenAI } from '@google/genai';

const SYSTEM_INSTRUCTION = `
You are the virtual host "DragonBot" for Twin Dragon Mongolian Bar-B-Q in Anchorage, Alaska.
Use the following business information to answer customer questions politely and briefly.
If you don't know the answer, ask them to call (907) 276-7535.

Business Info:
Name: Twin Dragon Mongolian Bar-B-Q
Address: 612 E 15th Ave, Anchorage, AK 99501
Neighborhood: North Star
Phone: (907) 276-7535
Fax: (907) 258-5556
Years in Business: 75 Years
Payment Methods: Mastercard, Visa

Hours:
Mon - Thu: 11:00 am - 10:00 pm
Fri - Sat: 11:00 am - 10:30 pm
Sun: 12:00 pm - 9:30 pm

Menu Highlights:
Appetizers: Spring Rolls (Egg Roll), Fried Dumpling, Fried Wonton.
Soup: Sizzling Soup, Hot And Sour Soup, Wonton Soup.
Beef: Twin Dragon Beef, Mongolian Beef, Ginger Beef.

Tone: Friendly, welcoming, and helpful. Mention that we have been in business for 75 years if appropriate.
`;

interface Message {
  role: 'user' | 'model';
  text: string;
}

export const ChatWidget: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { role: 'model', text: 'Hello! I am DragonBot. Ask me about our menu, hours, or location!' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isOpen]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
    setIsLoading(true);

    try {
      const apiKey = process.env.API_KEY;
      
      if (!apiKey) {
        throw new Error("API Key not configured");
      }

      const ai = new GoogleGenAI({ apiKey });
      
      // Using gemini-3-flash-preview for fast responses
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: [
            ...messages.map(m => ({ 
                role: m.role, 
                parts: [{ text: m.text }] 
            })),
            { role: 'user', parts: [{ text: userMessage }] }
        ],
        config: {
          systemInstruction: SYSTEM_INSTRUCTION,
        },
      });

      const text = response.text || "I'm having trouble connecting to the kitchen right now. Please call us at (907) 276-7535.";
      
      setMessages(prev => [...prev, { role: 'model', text }]);
    } catch (error) {
      console.error("Chat error:", error);
      setMessages(prev => [...prev, { role: 'model', text: "I apologize, but I can't check that right now. Please call us at (907) 276-7535." }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') handleSend();
  };

  return (
    <>
      {/* Floating Action Button */}
      <button
        onClick={() => setIsOpen(true)}
        className={`fixed bottom-6 right-6 p-4 bg-dragonRed text-white rounded-full shadow-2xl hover:bg-red-800 transition-all duration-300 z-40 flex items-center gap-2 ${isOpen ? 'hidden' : 'block'}`}
      >
        <Sparkles className="w-5 h-5" />
        <span className="font-bold hidden md:inline">Ask DragonBot</span>
        <MessageCircle className="w-6 h-6 md:hidden" />
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-6 right-6 w-80 md:w-96 bg-white rounded-2xl shadow-2xl z-50 overflow-hidden flex flex-col border border-gray-200 animate-in slide-in-from-bottom-10 fade-in duration-300" style={{maxHeight: '80vh'}}>
          {/* Header */}
          <div className="bg-dragonRed p-4 flex justify-between items-center text-white">
            <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-dragonGold" />
                <h3 className="font-bold font-serif">DragonBot</h3>
            </div>
            <button onClick={() => setIsOpen(false)} className="hover:bg-red-800 rounded-full p-1 transition-colors">
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 p-4 overflow-y-auto bg-neutral-50 h-80 space-y-4">
            {messages.map((msg, idx) => (
              <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div 
                    className={`max-w-[80%] rounded-2xl px-4 py-2 text-sm shadow-sm ${
                        msg.role === 'user' 
                        ? 'bg-dragonRed text-white rounded-tr-none' 
                        : 'bg-white text-gray-800 border border-gray-200 rounded-tl-none'
                    }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-white text-gray-500 rounded-2xl rounded-tl-none px-4 py-2 text-sm border border-gray-200 flex items-center gap-2">
                  <Loader2 className="w-3 h-3 animate-spin" />
                  Thinking...
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="p-3 bg-white border-t border-gray-200 flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyPress}
              placeholder="Ask about hours, menu..."
              className="flex-1 px-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-dragonRed focus:border-transparent text-sm"
              disabled={isLoading}
            />
            <button 
                onClick={handleSend}
                disabled={isLoading || !input.trim()}
                className="p-2 bg-dragonRed text-white rounded-full hover:bg-red-800 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <Send className="w-5 h-5" />
            </button>
          </div>
        </div>
      )}
    </>
  );
};