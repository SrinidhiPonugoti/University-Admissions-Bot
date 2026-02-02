
import React from 'react';
import { HashRouter as Router, Routes, Route, Link } from 'react-router-dom';
import TopNav from './components/TopNav';
import Dashboard from './components/Dashboard';
import ProgramExplorer from './components/ProgramExplorer';
import ChatBot from './components/ChatBot';
import ApplicationTracker from './components/ApplicationTracker';
import ScholarshipMatcher from './components/ScholarshipMatcher';
import VirtualTour from './components/VirtualTour';

const App: React.FC = () => {
  return (
    <Router>
      <div className="min-h-screen bg-slate-50 text-slate-900 selection:bg-blue-100 selection:text-blue-900">
        {/* Dynamic Background Mesh */}
        <div className="fixed inset-0 z-0 opacity-40 pointer-events-none overflow-hidden">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-200/50 rounded-full blur-[120px]"></div>
          <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-indigo-200/50 rounded-full blur-[120px]"></div>
        </div>

        <TopNav />
        
        <main className="relative z-10 max-w-7xl mx-auto px-4 md:px-8 pb-20 pt-8 transition-all min-h-screen">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/programs" element={<ProgramExplorer />} />
            <Route path="/tracker" element={<ApplicationTracker />} />
            <Route path="/assistant" element={<ChatBot />} />
            <Route path="/scholarships" element={<ScholarshipMatcher />} />
            <Route path="/tour" element={<VirtualTour />} />
          </Routes>
        </main>

        {/* Mobile Command Bar (Visible on small screens) */}
        <div className="md:hidden fixed bottom-6 left-6 right-6 z-50">
          <div className="bg-slate-900/90 backdrop-blur-lg border border-white/10 p-2 rounded-2xl flex items-center justify-around shadow-2xl">
            <Link to="/" className="p-3 text-white/60 hover:text-white transition-colors">🏠</Link>
            <Link to="/programs" className="p-3 text-white/60 hover:text-white transition-colors">🎓</Link>
            <Link to="/assistant" className="p-4 bg-blue-600 rounded-xl text-white shadow-lg -mt-8 hover:scale-110 transition-transform">🤖</Link>
            <Link to="/tracker" className="p-3 text-white/60 hover:text-white transition-colors">🎯</Link>
            <Link to="/tour" className="p-3 text-white/60 hover:text-white transition-colors">🏛️</Link>
          </div>
        </div>

        {/* Desktop Assistant Bubble */}
        <div className="hidden md:block fixed bottom-8 right-8 z-50 group">
          <Link 
            to="/assistant"
            className="w-16 h-16 bg-blue-600 text-white rounded-3xl flex items-center justify-center shadow-2xl hover:scale-110 hover:-rotate-3 transition-all border-4 border-white/50 backdrop-blur"
          >
            <span className="text-2xl">✨</span>
            <div className="absolute right-full mr-4 bg-slate-900 text-white px-4 py-2 rounded-2xl text-xs whitespace-nowrap opacity-0 group-hover:opacity-100 transition-all pointer-events-none translate-x-4 group-hover:translate-x-0 shadow-2xl border border-slate-700">
              <span className="font-bold">EduAI</span> is online
            </div>
          </Link>
        </div>
      </div>
    </Router>
  );
};

export default App;
