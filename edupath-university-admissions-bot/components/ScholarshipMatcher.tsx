
import React, { useState } from 'react';
import { MOCK_SCHOLARSHIPS } from '../constants';
import { Scholarship } from '../types';

const ScholarshipMatcher: React.FC = () => {
  const [gpa, setGpa] = useState<number>(3.5);
  const [userInterest, setUserInterest] = useState<string>('General');

  const matched = MOCK_SCHOLARSHIPS.filter(s => {
    const gpaMatch = gpa >= s.minGpa;
    const catMatch = userInterest === 'General' || s.category === 'General' || s.category === userInterest;
    return gpaMatch && catMatch;
  });

  return (
    <div className="space-y-8 animate-fadeIn">
      <div className="bg-gradient-to-br from-blue-600 to-indigo-700 p-8 rounded-3xl text-white shadow-xl">
        <h2 className="text-3xl font-bold mb-2">Scholarship Matcher</h2>
        <p className="text-blue-100 mb-8 max-w-xl">Input your current academic standing to see what financial aid opportunities you qualify for.</p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-wider text-blue-200">Current GPA</label>
            <input 
              type="range" 
              min="2.0" 
              max="4.0" 
              step="0.1" 
              value={gpa} 
              onChange={(e) => setGpa(parseFloat(e.target.value))}
              className="w-full h-2 bg-blue-400 rounded-lg appearance-none cursor-pointer accent-white"
            />
            <div className="flex justify-between text-xl font-bold">
              <span>2.0</span>
              <span className="bg-white text-blue-600 px-4 py-1 rounded-lg shadow-inner">{gpa.toFixed(1)}</span>
              <span>4.0</span>
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-wider text-blue-200">Intended Department</label>
            <select 
              value={userInterest}
              onChange={(e) => setUserInterest(e.target.value)}
              className="w-full bg-blue-500/30 border border-blue-400 rounded-xl px-4 py-3 outline-none focus:bg-blue-500/50 transition-colors"
            >
              <option value="General">All Departments</option>
              <option value="Engineering">Engineering</option>
              <option value="Technology">Technology</option>
              <option value="Management">Management</option>
            </select>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {matched.map(s => (
          <div key={s.id} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-24 h-24 bg-blue-50 rounded-bl-full -mr-8 -mt-8 transition-transform group-hover:scale-110"></div>
            <div className="relative">
              <span className="text-3xl font-bold text-blue-600">{s.amount}</span>
              <h3 className="text-lg font-bold text-slate-900 mt-2">{s.name}</h3>
              <p className="text-sm text-slate-500 mt-1 mb-4">{s.criteria}</p>
              
              <div className="flex items-center justify-between text-xs font-semibold">
                <span className="text-slate-400 italic">Deadline: {new Date(s.deadline).toLocaleDateString()}</span>
                <button className="text-blue-600 hover:underline">Apply Now →</button>
              </div>
            </div>
          </div>
        ))}
        {matched.length === 0 && (
          <div className="md:col-span-2 py-12 text-center bg-slate-100 rounded-2xl border-2 border-dashed border-slate-300">
            <p className="text-slate-500 font-medium italic">No direct matches. Try adjusting your GPA filter or department.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ScholarshipMatcher;
