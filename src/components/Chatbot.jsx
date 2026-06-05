import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, Bot, User } from 'lucide-react';

const AI_KNOWLEDGE_BASE = [
  { keywords: ["room", "suite", "khali", "availability", "stay", "book"], response: "Pranam! AAR Resort & Spa houses 78 exclusive majestic sanctuaries. Currently, we have 4 Imperial Suites and 5 Rajputana Twin Rooms available for booking this week. Would you like to proceed to our Inquiry channel below to reserve one?" },
  { keywords: ["price", "rate", "cost", "paise", "tariff"], response: "Our luxury room tariff matrix ranges from ₹18,000* per night for our Rajputana Valley layouts to ₹45,000* per night for our signature Imperial Suites featuring a private mountain-facing pool deck." },
  { keywords: ["facility", "amenity", "pool", "parking", "wifi"], response: "We offer premium facilities including valet parking, free high-speed mesh Wi-Fi, 4 majestic fine-dining venues (including Suvarna Mahal), an indoor heated pool canopy, and 24-hour Royal Butler logistics." },
  { keywords: ["food", "restaurant", "dining", "bar", "khana"], response: "Our culinary arts suite features 4 fine-dining spots: Suvarna Mahal for authentic royal Indian dishes, Polo Bar for high-end cocktails, Steam for Mediterranean delicacies, and Rajput Room for international curation." },
  { keywords: ["spa", "wellness", "massage"], response: "Rejuvenate your body, mind, and soul at our signature 'J Wellness Circle', which offers traditional Indian therapies, hot stone wellness sequences, and organic holistic spa rituals looking over the Dehradun hills." },
  { keywords: ["location", "address", "kahan", "where"], response: "AAR Resort & Spa is located safely in the serene foothills of Pondha (Via Premnagar), right near the Dehradun Hills sanctuary in Uttarakhand. It's roughly a 45-minute scenic drive from the central Dehradun station." }
];

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { sender: 'bot', text: 'Welcome to AAR Resort & Spa, Pondha. I am your Royal Concierge. How may I assist your imperial journey today? (Ask me about Room Availability, Tariffs, Dining, or Spa facilities).' }
  ]);
  const [input, setInput] = useState('');
  const chatEndRef = useRef(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userText = input.trim();
    const newMessages = [...messages, { sender: 'user', text: userText }];
    setMessages(newMessages);
    setInput('');

    // AI Context Keyword Processing Logic Loop
    setTimeout(() => {
      const sanitizedText = userText.toLowerCase();
      let matchedResponse = "I apologize, Your Highness. I couldn't completely match that query with our system database. Could you please specify if you are asking about Rooms availability, Tariffs, Restaurants, or our J Wellness Spa?";

      for (const entry of AI_KNOWLEDGE_BASE) {
        if (entry.keywords.some(keyword => sanitizedText.includes(keyword))) {
          matchedResponse = entry.response;
          break;
        }
      }

      setMessages((prev) => [...prev, { sender: 'bot', text: matchedResponse }]);
    }, 650);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 font-sans">
      
      {/* Chatbot Floating Round Button */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="bg-slate-950 hover:bg-[#d98a6c] text-white hover:text-slate-950 p-4 rounded-full shadow-2xl border border-[#d98a6c]/40 transition-all duration-300 flex items-center justify-center group transform hover:scale-105"
        title="Open Royal Concierge"
      >
        {isOpen ? <X size={24} /> : <MessageSquare size={24} className="animate-pulse group-hover:animate-none" />}
      </button>

      {/* Chat Windows Matrix Display */}
      {isOpen && (
        <div className="absolute bottom-16 right-0 w-[330px] md:w-[380px] h-[450px] bg-slate-900 border border-[#d98a6c]/30 rounded-xl shadow-2xl flex flex-col overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-300">
          
          {/* Header Layout */}
          <div className="bg-slate-950 px-4 py-3.5 border-b border-white/5 flex justify-between items-center">
            <div className="flex items-center gap-2.5">
              <div className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></div>
              <div className="text-left">
                <h4 className="text-white text-xs font-serif font-bold tracking-widest uppercase">Royal Concierge AI</h4>
                <p className="text-[9px] text-slate-400 tracking-wider">AAR Front-Desk Virtual Hub</p>
              </div>
            </div>
            <button onClick={() => setIsOpen(false)} className="text-slate-400 hover:text-white transition-colors"><X size={16} /></button>
          </div>

          {/* Messages Conversational Feed Area */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-slate-950/40 scrollbar-thin">
            {messages.map((msg, idx) => (
              <div key={idx} className={`flex items-start gap-2.5 ${msg.sender === 'user' ? 'flex-row-reverse' : 'text-left'}`}>
                <div className={`p-2 rounded-full border shrink-0 ${msg.sender === 'user' ? 'bg-[#d98a6c]/20 border-[#d98a6c]/30 text-[#d98a6c]' : 'bg-slate-800 border-slate-700 text-slate-300'}`}>
                  {msg.sender === 'user' ? <User size={12} /> : <Bot size={12} />}
                </div>
                <div className={`max-w-[78%] rounded-xl p-3 text-xs leading-relaxed font-light ${msg.sender === 'user' ? 'bg-[#d98a6c] text-slate-950 rounded-tr-none text-right font-medium' : 'bg-slate-800/80 text-slate-200 rounded-tl-none border border-white/5'}`}>
                  {msg.text}
                </div>
              </div>
            ))}
            <div ref={chatEndRef} />
          </div>

          {/* Form Action Input Bar */}
          <form onSubmit={handleSendMessage} className="p-2.5 bg-slate-950 border-t border-white/5 flex gap-2">
            <input 
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about rooms, price, or pool..."
              className="flex-1 bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white placeholder-slate-400 focus:outline-none focus:border-[#d98a6c]"
            />
            <button 
              type="submit"
              className="bg-[#d98a6c] hover:bg-[#c5795c] text-slate-950 p-2 rounded-lg transition-colors flex items-center justify-center shrink-0"
            >
              <Send size={14} />
            </button>
          </form>

        </div>
      )}

    </div>
  );
}