
import React, { useState, useRef, useEffect } from 'react';
import { getAdmissionsAdvice } from '../services/geminiService';
import { ChatMessage } from '../types';

const ChatBot: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    { 
      role: 'model', 
      text: "Hello Alex! I'm your AI Admissions Copilot. I've optimized my knowledge base with the latest university catalogs. How can I help you accelerate your application today?",
      timestamp: new Date() 
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg: ChatMessage = { role: 'user', text: input, timestamp: new Date() };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    const aiResponse = await getAdmissionsAdvice(input);
    const modelMsg: ChatMessage = { role: 'model', text: aiResponse, timestamp: new Date() };
    
    setMessages(prev => [...prev, modelMsg]);
    setIsLoading(false);
  };

  return (
    <div className="pt-24 max-w-6xl mx-auto h-[calc(100vh-8rem)] flex gap-6 animate-fadeIn">
      {/* Sidebar Info Panel */}
      <div className="hidden lg:flex flex-col w-72 space-y-4">
        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
          <h4 className="font-bold text-slate-900 mb-4">Chat context</h4>
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-400 uppercase">
              <span className="w-2 h-2 bg-green-500 rounded-full"></span> Live Updates
            </div>
            <div className="p-3 bg-blue-50 rounded-xl text-[10px] text-blue-700 font-bold leading-relaxed">
              ScaleDown is compressing 100+ program catalogs by 75% for instant accuracy.
            </div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex-1">
          <h4 className="font-bold text-slate-900 mb-4">Suggested Topics</h4>
          <div className="space-y-2">
            {['Scholarship Eligibility', 'Branch Recommendations', 'Essay Structure Tips', 'Virtual Tour Booking'].map(t => (
              <button 
                key={t}
                onClick={() => setInput(t)}
                className="w-full text-left p-2 text-xs font-medium text-slate-600 hover:bg-slate-50 hover:text-blue-600 rounded-lg transition-all"
              >
                • {t}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Chat Interface */}
      <div className="flex-1 flex flex-col bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-200">
        <div className="p-6 bg-slate-900 text-white flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-blue-600 rounded-2xl flex items-center justify-center text-2xl shadow-inner">✨</div>
            <div>
              <h3 className="font-bold text-lg leading-tight">Admissions Copilot</h3>
              <p className="text-xs text-blue-400 font-medium tracking-wide">AI-Powered Guidance</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right hidden sm:block">
              <div className="text-[10px] font-bold text-slate-500 uppercase">Response Rate</div>
              <div className="text-sm font-bold text-green-400">99.8% accurate</div>
            </div>
            <button className="p-3 hover:bg-slate-800 rounded-2xl transition-all">⚙️</button>
          </div>
        </div>

        <div ref={scrollRef} className="flex-1 overflow-y-auto p-8 space-y-6 bg-slate-50/50 custom-scrollbar">
          {messages.map((m, idx) => (
            <div key={idx} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[75%] p-5 rounded-3xl shadow-sm border ${
                m.role === 'user' 
                  ? 'bg-blue-600 text-white border-blue-500 rounded-tr-none' 
                  : 'bg-white text-slate-800 border-slate-100 rounded-tl-none'
              }`}>
                <div className="prose prose-sm prose-slate max-w-none">
                  {m.text.split('\n').map((line, i) => (
                    <p key={i} className={`mb-3 last:mb-0 leading-relaxed ${m.role === 'user' ? 'text-blue-50' : 'text-slate-600'}`}>{line}</p>
                  ))}
                </div>
                <div className={`text-[9px] mt-4 font-bold tracking-widest uppercase ${m.role === 'user' ? 'text-blue-200' : 'text-slate-300'}`}>
                  {m.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </div>
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="flex justify-start">
              <div className="bg-white p-5 rounded-3xl shadow-sm border border-slate-100 flex gap-2">
                <div className="w-2 h-2 bg-blue-600 rounded-full animate-bounce"></div>
                <div className="w-2 h-2 bg-blue-600 rounded-full animate-bounce delay-100"></div>
                <div className="w-2 h-2 bg-blue-600 rounded-full animate-bounce delay-200"></div>
              </div>
            </div>
          )}
        </div>

        <div className="p-6 bg-white border-t border-slate-100">
          <div className="flex gap-4 items-center">
            <div className="flex-1 relative">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Type your question here..."
                className="w-full pl-6 pr-12 py-4 rounded-2xl border border-slate-200 focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 bg-slate-50 transition-all text-sm"
              />
              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-300 pointer-events-none">⌘K</span>
            </div>
            <button
              onClick={handleSend}
              disabled={isLoading}
              className="bg-blue-600 hover:bg-blue-700 text-white w-14 h-14 rounded-2xl font-bold transition-all disabled:opacity-50 flex items-center justify-center shadow-lg shadow-blue-200 shrink-0"
            >
              <span className="text-xl">✈️</span>
            </button>
          </div>
          <div className="flex justify-between mt-4">
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-tighter">
              Secured Connection • 24/7 AI Guidance
            </p>
            <div className="flex gap-2">
              <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
              <div className="w-2 h-2 bg-slate-200 rounded-full"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChatBot;
