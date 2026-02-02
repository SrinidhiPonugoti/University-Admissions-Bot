
import React from 'react';

const TOUR_SPOTS = [
  { id: 1, name: "The Main Quad", img: "https://images.unsplash.com/photo-1541339907198-e08756eaa539?auto=format&fit=crop&w=800&q=80", tag: "Campus Heart" },
  { id: 2, name: "Tech Lab 304", img: "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?auto=format&fit=crop&w=800&q=80", tag: "Innovation Hub" },
  { id: 3, name: "Horizon Library", img: "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=800&q=80", tag: "Quiet Study" },
  { id: 4, name: "Student Lounge", img: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=800&q=80", tag: "Recreation" },
  { id: 5, name: "Engineering Workshop", img: "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=800&q=80", tag: "Hands-on" },
  { id: 6, name: "Botanical Gardens", img: "https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?auto=format&fit=crop&w=800&q=80", tag: "Nature" }
];

const VirtualTour: React.FC = () => {
  return (
    <div className="pt-24 space-y-12 animate-fadeIn">
      <header className="bg-white p-10 rounded-[48px] border border-slate-200 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-8">
        <div className="max-w-xl">
          <h2 className="text-4xl font-black text-slate-900 tracking-tight leading-none mb-4">Experience GHU</h2>
          <p className="text-slate-500 font-medium text-lg">Step into the future of learning. Explore our immersive campus facilities from anywhere in the world.</p>
        </div>
        <div className="flex gap-4">
          <button className="bg-blue-600 text-white px-8 py-4 rounded-2xl font-black text-sm uppercase tracking-widest shadow-xl shadow-blue-200 hover:scale-105 transition-all active:scale-95">
            Book Live Visit
          </button>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {TOUR_SPOTS.map(spot => (
          <div key={spot.id} className="group relative rounded-[40px] overflow-hidden aspect-[4/3] shadow-2xl hover:shadow-blue-200/50 transition-all duration-700 cursor-pointer">
            <img 
              src={spot.img} 
              className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" 
              alt={spot.name} 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/20 to-transparent opacity-80 group-hover:opacity-100 transition-opacity"></div>
            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity scale-75 group-hover:scale-100 duration-500">
              <div className="w-16 h-16 bg-white/20 backdrop-blur-xl border border-white/30 rounded-full flex items-center justify-center text-white text-3xl">🥽</div>
            </div>
            <div className="absolute bottom-8 left-8 right-8 text-white">
              <span className="bg-blue-500/90 backdrop-blur-md text-[10px] font-black uppercase tracking-[0.2em] px-3 py-1.5 rounded-lg mb-4 inline-block shadow-lg">
                {spot.tag}
              </span>
              <h3 className="text-2xl font-black tracking-tight">{spot.name}</h3>
              <div className="flex items-center gap-2 mt-2 text-xs font-bold text-white/60 group-hover:text-blue-300 transition-colors">
                <span className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></span>
                VR Ready Exploration
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-gradient-to-r from-slate-900 to-indigo-950 p-12 rounded-[56px] text-white flex flex-col lg:flex-row items-center gap-12 overflow-hidden relative shadow-3xl">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/20 blur-[100px] rounded-full"></div>
        <div className="relative z-10 flex-1 space-y-6">
          <div className="inline-block bg-white/10 backdrop-blur-xl border border-white/20 px-4 py-2 rounded-2xl text-xs font-black uppercase tracking-widest text-blue-300">
            Next Webinar: Tomorrow @ 2PM
          </div>
          <h3 className="text-4xl font-black tracking-tight leading-tight">Live Guided Experience</h3>
          <p className="text-slate-400 text-lg font-medium leading-relaxed max-w-lg">
            Join our expert student ambassadors for a high-definition live tour and Q&A session. Get real answers about campus life, dorms, and culture.
          </p>
          <div className="flex flex-wrap gap-4 pt-4">
            <button className="bg-white text-slate-900 px-8 py-4 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-blue-50 transition-all active:scale-95">
              Secure My Spot
            </button>
            <div className="flex -space-x-3 items-center">
              {[1, 2, 3, 4].map(i => (
                <img key={i} src={`https://picsum.photos/seed/face${i}/40/40`} className="w-10 h-10 rounded-full border-4 border-slate-900 shadow-xl" />
              ))}
              <span className="ml-4 text-xs font-bold text-slate-500">+124 students attending</span>
            </div>
          </div>
        </div>
        <div className="relative z-10 w-full lg:w-1/3 aspect-video rounded-3xl overflow-hidden shadow-2xl border-4 border-white/10 group cursor-pointer">
          <img src="https://images.unsplash.com/photo-1498243639359-f7c895175f5f?auto=format&fit=crop&w=600&q=80" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
          <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
            <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center pl-1 shadow-2xl group-hover:scale-110 transition-transform">
              <span className="text-slate-900 text-xl">▶</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VirtualTour;
