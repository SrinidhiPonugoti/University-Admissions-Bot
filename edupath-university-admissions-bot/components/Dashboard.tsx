
import React from 'react';
import { Link } from 'react-router-dom';
import { MOCK_PROGRAMS, INITIAL_STEPS } from '../constants';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { name: 'Aug', visits: 400 },
  { name: 'Sep', visits: 800 },
  { name: 'Oct', visits: 1200 },
  { name: 'Nov', visits: 1100 },
  { name: 'Dec', visits: 2400 },
];

const Dashboard: React.FC = () => {
  // Fix: Renamed completedSteps to completedCount to resolve error on line 48 and updated progress calculation
  const completedCount = INITIAL_STEPS.filter(s => s.completed).length;
  const progress = (completedCount / INITIAL_STEPS.length) * 100;

  return (
    <div className="pt-24 space-y-8 animate-fadeIn">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h2 className="text-4xl font-extrabold tracking-tight text-slate-900">Student Hub</h2>
          <p className="text-slate-500 mt-2 font-medium">Global Horizon University Admissions Portal</p>
        </div>
        <div className="flex gap-2">
          <div className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1">
            <span className="w-2 h-2 bg-green-500 rounded-full"></span>
            Application Active
          </div>
        </div>
      </header>

      {/* Bento Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-6 lg:grid-cols-12 gap-6 auto-rows-[160px]">
        
        {/* Progress Card - Large */}
        <div className="md:col-span-6 lg:col-span-8 row-span-2 bg-white rounded-3xl p-8 border border-slate-200 shadow-sm flex flex-col justify-between group overflow-hidden relative">
          <div className="absolute -right-20 -top-20 w-64 h-64 bg-blue-50 rounded-full group-hover:scale-110 transition-transform duration-700"></div>
          <div className="relative z-10">
            <h3 className="text-xl font-bold mb-2">Application Journey</h3>
            <p className="text-slate-500 text-sm mb-8">You are moving faster than 80% of applicants this month.</p>
            
            <div className="flex items-end gap-12">
              <div className="flex-1">
                <div className="flex justify-between mb-4 items-end">
                  <span className="text-4xl font-black text-blue-600">{Math.round(progress)}%</span>
                  <span className="text-slate-400 font-bold text-sm uppercase">{completedCount}/{INITIAL_STEPS.length} Milestones</span>
                </div>
                <div className="w-full bg-slate-100 h-4 rounded-full overflow-hidden">
                  <div className="bg-blue-600 h-full rounded-full transition-all duration-1000" style={{ width: `${progress}%` }}></div>
                </div>
              </div>
              <Link to="/tracker" className="bg-slate-900 text-white px-6 py-3 rounded-2xl font-bold text-sm hover:bg-slate-800 transition-all">
                Track Details →
              </Link>
            </div>
          </div>
        </div>

        {/* AI Quick Suggestion - Small */}
        <div className="md:col-span-3 lg:col-span-4 row-span-2 bg-gradient-to-br from-indigo-600 to-blue-700 rounded-3xl p-8 text-white flex flex-col justify-between shadow-xl shadow-blue-200">
          <div>
            <div className="w-12 h-12 bg-white/20 backdrop-blur rounded-2xl flex items-center justify-center text-2xl mb-4">✨</div>
            <h3 className="text-xl font-bold">AI Insight</h3>
            <p className="text-blue-100/80 text-sm mt-2 leading-relaxed">
              Based on your interest in "Data Science", our <b>Scholarship Excellence Grant</b> matches your profile perfectly.
            </p>
          </div>
          <Link to="/assistant" className="bg-white text-blue-600 px-4 py-3 rounded-2xl text-center font-bold text-sm hover:bg-blue-50 transition-all">
            Chat with AI
          </Link>
        </div>

        {/* Stats Section - Mini Tiles */}
        <div className="md:col-span-3 lg:col-span-3 row-span-1 bg-white rounded-3xl p-6 border border-slate-200 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 bg-amber-50 rounded-2xl flex items-center justify-center text-2xl">⏳</div>
          <div>
            <div className="text-xs font-bold text-slate-400 uppercase">Next Deadline</div>
            <div className="text-lg font-bold">Nov 15</div>
          </div>
        </div>

        <div className="md:col-span-3 lg:col-span-3 row-span-1 bg-white rounded-3xl p-6 border border-slate-200 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center text-2xl">💸</div>
          <div>
            <div className="text-xs font-bold text-slate-400 uppercase">Financing</div>
            <div className="text-lg font-bold">$20k Match</div>
          </div>
        </div>

        {/* Chart Card - Medium */}
        <div className="md:col-span-6 lg:col-span-6 row-span-2 bg-white rounded-3xl p-8 border border-slate-200 shadow-sm flex flex-col">
          <h3 className="text-lg font-bold mb-4">Engagement Activity</h3>
          <div className="flex-1 w-full h-full min-h-[140px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorVisits" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2563eb" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#2563eb" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 10}} />
                <Tooltip />
                <Area type="monotone" dataKey="visits" stroke="#2563eb" fillOpacity={1} fill="url(#colorVisits)" strokeWidth={3} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Program Preview */}
        <div className="md:col-span-6 lg:col-span-6 row-span-2 bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden flex flex-col">
          <div className="p-6 border-b border-slate-100 flex justify-between items-center">
            <h3 className="font-bold">Top Recommendations</h3>
            <Link to="/programs" className="text-xs font-bold text-blue-600">View All</Link>
          </div>
          <div className="flex-1 p-2 space-y-1">
            {MOCK_PROGRAMS.slice(0, 3).map(p => (
              <div key={p.id} className="flex items-center gap-4 p-3 hover:bg-slate-50 rounded-2xl transition-all cursor-pointer group">
                <img src={p.image} className="w-12 h-12 rounded-xl object-cover" />
                <div className="flex-1">
                  <h4 className="text-sm font-bold text-slate-900 group-hover:text-blue-600 transition-colors">{p.name}</h4>
                  <p className="text-[10px] text-slate-400 font-bold uppercase">{p.category}</p>
                </div>
                <div className="text-slate-300 group-hover:text-blue-600 transition-all">→</div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};

export default Dashboard;
