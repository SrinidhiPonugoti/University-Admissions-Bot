
import React, { useState } from 'react';
import { INITIAL_STEPS } from '../constants';
import { ApplicationStep } from '../types';

const ApplicationTracker: React.FC = () => {
  const [steps, setSteps] = useState<ApplicationStep[]>(INITIAL_STEPS);

  const toggleStep = (id: string) => {
    setSteps(prev => prev.map(s => s.id === id ? { ...s, completed: !s.completed } : s));
  };

  const completedCount = steps.filter(s => s.completed).length;

  return (
    <div className="max-w-4xl mx-auto animate-fadeIn">
      <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 mb-8">
        <div className="flex justify-between items-end mb-6">
          <div>
            <h2 className="text-3xl font-bold text-slate-900">Application Checklist</h2>
            <p className="text-slate-500">Follow these steps to complete your admission to Global Horizon University.</p>
          </div>
          <div className="text-right">
            <div className="text-3xl font-bold text-blue-600">{completedCount}/{steps.length}</div>
            <div className="text-xs text-slate-400 uppercase font-bold">Steps Done</div>
          </div>
        </div>

        <div className="w-full bg-slate-100 h-3 rounded-full overflow-hidden">
          <div 
            className="bg-blue-600 h-full rounded-full transition-all duration-700 ease-out"
            style={{ width: `${(completedCount / steps.length) * 100}%` }}
          />
        </div>
      </div>

      <div className="space-y-4">
        {steps.map(step => (
          <div 
            key={step.id}
            onClick={() => toggleStep(step.id)}
            className={`flex items-center gap-6 p-6 rounded-2xl border-2 transition-all cursor-pointer ${
              step.completed 
                ? 'bg-green-50 border-green-200 opacity-75' 
                : 'bg-white border-white hover:border-blue-100 shadow-sm'
            }`}
          >
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xl ${
              step.completed ? 'bg-green-500 text-white' : 'border-2 border-slate-200 text-transparent bg-slate-50'
            }`}>
              {step.completed ? '✓' : ''}
            </div>
            
            <div className="flex-1">
              <div className="flex items-center justify-between mb-1">
                <h3 className={`font-bold text-lg ${step.completed ? 'text-slate-400 line-through' : 'text-slate-900'}`}>
                  {step.task}
                </h3>
                <span className={`text-xs px-2 py-1 rounded font-bold uppercase ${
                  step.category === 'Exam' ? 'bg-amber-100 text-amber-700' :
                  step.category === 'Document' ? 'bg-blue-100 text-blue-700' :
                  'bg-purple-100 text-purple-700'
                }`}>
                  {step.category}
                </span>
              </div>
              <p className="text-sm text-slate-500">Due by: {new Date(step.dueDate).toLocaleDateString(undefined, { month: 'long', day: 'numeric', year: 'numeric' })}</p>
            </div>

            <button className="text-slate-300 hover:text-slate-500 px-2 py-1">
              ⓘ
            </button>
          </div>
        ))}
      </div>

      <div className="mt-8 p-6 bg-slate-900 text-white rounded-2xl flex items-center justify-between">
        <div>
          <h4 className="font-bold">Need help with your personal statement?</h4>
          <p className="text-slate-400 text-sm">Our AI Assistant can review your draft or give you brainstorm prompts.</p>
        </div>
        <button className="bg-blue-600 hover:bg-blue-700 px-6 py-2 rounded-lg font-bold transition-colors">
          Ask AI Now
        </button>
      </div>
    </div>
  );
};

export default ApplicationTracker;
