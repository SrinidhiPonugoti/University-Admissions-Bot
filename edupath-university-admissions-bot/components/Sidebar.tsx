
import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const navItems = [
  { label: 'Dashboard', path: '/', icon: '📊' },
  { label: 'Programs', path: '/programs', icon: '🎓' },
  { label: 'Applications', path: '/tracker', icon: '📝' },
  { label: 'Scholarships', path: '/scholarships', icon: '💰' },
  { label: 'AI Assistant', path: '/assistant', icon: '🤖' },
  { label: 'Campus Tour', path: '/tour', icon: '🏛️' },
];

const Sidebar: React.FC = () => {
  const location = useLocation();

  return (
    <aside className="w-64 bg-slate-900 text-white min-h-screen fixed left-0 top-0 hidden lg:flex flex-col">
      <div className="p-6 border-b border-slate-800">
        <h1 className="text-2xl font-bold text-blue-400">EduPath</h1>
        <p className="text-xs text-slate-400 mt-1 uppercase tracking-widest font-semibold">Admissions Portal</p>
      </div>
      
      <nav className="flex-1 mt-6 px-4">
        {navItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`flex items-center gap-3 px-4 py-3 rounded-lg mb-2 transition-colors ${
              location.pathname === item.path
                ? 'bg-blue-600 text-white'
                : 'text-slate-400 hover:bg-slate-800 hover:text-white'
            }`}
          >
            <span className="text-lg">{item.icon}</span>
            <span className="font-medium">{item.label}</span>
          </Link>
        ))}
      </nav>

      <div className="p-6 border-t border-slate-800">
        <div className="flex items-center gap-3">
          <img src="https://picsum.photos/seed/user/32/32" className="rounded-full bg-slate-700" alt="Avatar" />
          <div>
            <p className="text-sm font-semibold">Alex Johnson</p>
            <p className="text-xs text-slate-400 italic">Prospective Student</p>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
