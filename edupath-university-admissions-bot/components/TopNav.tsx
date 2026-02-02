
import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const navItems = [
  { label: 'Overview', path: '/', icon: '🏠' },
  { label: 'Programs', path: '/programs', icon: '🎓' },
  { label: 'Tracker', path: '/tracker', icon: '🎯' },
  { label: 'Finance', path: '/scholarships', icon: '💰' },
  { label: 'Campus', path: '/tour', icon: '🏛️' },
];

const TopNav: React.FC = () => {
  const location = useLocation();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-4">
      <div className="max-w-7xl mx-auto bg-white/70 backdrop-blur-xl border border-white/20 shadow-lg rounded-2xl flex items-center justify-between px-6 py-3">
        <div className="flex items-center gap-8">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold">E</div>
            <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-slate-900 to-slate-600">EduPath</span>
          </Link>
          
          <div className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all flex items-center gap-2 ${
                  location.pathname === item.path
                    ? 'bg-blue-600 text-white shadow-md shadow-blue-200'
                    : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                <span>{item.icon}</span>
                {item.label}
              </Link>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-4">
          <Link to="/assistant" className="hidden sm:flex items-center gap-2 bg-slate-900 text-white px-4 py-2 rounded-xl text-sm font-bold hover:bg-slate-800 transition-all">
            <span className="animate-pulse">✨</span> Ask AI
          </Link>
          <div className="h-8 w-px bg-slate-200 mx-2"></div>
          <img src="https://picsum.photos/seed/user/32/32" className="w-9 h-9 rounded-full ring-2 ring-blue-500/20" alt="Profile" />
        </div>
      </div>
    </nav>
  );
};

export default TopNav;
