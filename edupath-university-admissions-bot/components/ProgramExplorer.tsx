
import React, { useState } from 'react';
import { MOCK_PROGRAMS } from '../constants';
import { ProgramCategory } from '../types';

const ProgramExplorer: React.FC = () => {
  const [filter, setFilter] = useState<ProgramCategory | 'All'>('All');
  const [search, setSearch] = useState('');

  const filtered = MOCK_PROGRAMS.filter(p => {
    const matchesCategory = filter === 'All' || p.category === filter;
    const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase()) || 
                          p.description.toLowerCase().includes(search.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="pt-24 space-y-8 animate-fadeIn">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 bg-white p-8 rounded-[40px] border border-slate-200 shadow-sm">
        <div>
          <h2 className="text-4xl font-black text-slate-900 tracking-tight">Catalog</h2>
          <p className="text-slate-500 font-medium">Explore 100+ industry-aligned programs.</p>
        </div>
        <div className="flex gap-2 flex-wrap justify-end">
          {['All', ...Object.values(ProgramCategory)].map(cat => (
            <button
              key={cat}
              onClick={() => setFilter(cat as any)}
              className={`px-6 py-2.5 rounded-2xl text-xs font-bold transition-all ${
                filter === cat 
                  ? 'bg-blue-600 text-white shadow-xl shadow-blue-200 ring-4 ring-blue-500/10' 
                  : 'bg-slate-50 text-slate-600 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="relative group">
        <div className="absolute inset-y-0 left-6 flex items-center pointer-events-none">
          <span className="text-xl opacity-40 group-focus-within:opacity-100 transition-opacity">🔍</span>
        </div>
        <input 
          type="text" 
          placeholder="What do you want to learn today?"
          className="w-full pl-16 pr-8 py-5 rounded-[32px] border border-slate-200 shadow-sm focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all text-lg font-medium"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filtered.map(p => (
          <div key={p.id} className="bg-white rounded-[40px] shadow-sm border border-slate-200 overflow-hidden hover:shadow-2xl transition-all duration-500 group flex flex-col">
            <div className="relative h-56 overflow-hidden">
              <img src={p.image} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" alt={p.name} />
              <div className="absolute top-6 right-6 bg-white/80 backdrop-blur-md px-4 py-1.5 rounded-full text-[10px] font-black text-slate-800 shadow-xl uppercase tracking-widest border border-white/50">
                {p.duration}
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
            </div>
            <div className="p-8 flex-1 flex flex-col">
              <div className="flex items-center gap-2 mb-3">
                <span className="text-[10px] font-black text-blue-600 uppercase tracking-widest px-3 py-1 bg-blue-50 rounded-lg">{p.category}</span>
                <span className="w-1 h-1 bg-slate-300 rounded-full"></span>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{p.department}</span>
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-3 group-hover:text-blue-600 transition-colors leading-tight">{p.name}</h3>
              <p className="text-slate-500 text-sm mb-8 line-clamp-2 leading-relaxed font-medium">{p.description}</p>
              
              <div className="mt-auto grid grid-cols-2 gap-4 pt-6 border-t border-slate-50">
                <div>
                  <div className="text-[10px] font-bold text-slate-400 uppercase mb-1">Tuition</div>
                  <div className="text-sm font-black text-slate-800">{p.tuition}</div>
                </div>
                <div>
                  <div className="text-[10px] font-bold text-slate-400 uppercase mb-1">Next Intake</div>
                  <div className="text-sm font-black text-red-500">{new Date(p.deadline).toLocaleDateString()}</div>
                </div>
              </div>

              <div className="flex gap-3 mt-8">
                <button className="flex-1 bg-slate-900 text-white py-4 rounded-2xl text-xs font-black uppercase tracking-widest hover:bg-blue-600 transition-all shadow-xl shadow-slate-200 hover:shadow-blue-200 active:scale-95">
                  Apply Now
                </button>
                <button className="w-14 h-14 border border-slate-200 rounded-2xl flex items-center justify-center hover:bg-slate-50 transition-all">
                  🔖
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-32 bg-white rounded-[48px] border-2 border-dashed border-slate-200">
          <div className="text-7xl mb-6 grayscale opacity-50">🔭</div>
          <h3 className="text-2xl font-black text-slate-900">No matches found</h3>
          <p className="text-slate-500 font-medium max-w-sm mx-auto mt-2">Try searching for broader terms or changing your filters.</p>
          <button onClick={() => {setSearch(''); setFilter('All');}} className="mt-8 text-blue-600 font-bold hover:underline">Reset Filters</button>
        </div>
      )}
    </div>
  );
};

export default ProgramExplorer;
