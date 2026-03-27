
import React from 'react';
import { Github, Cpu, Activity, Zap } from 'lucide-react';

interface MindPixelsHeaderProps {
  isProcessing: boolean;
}

export const MindPixelsHeader: React.FC<MindPixelsHeaderProps> = ({ isProcessing }) => {
  return (
    <header className="h-20 px-10 flex items-center justify-between bg-white border-b-2 border-slate-950 sticky top-0 z-[100] transition-colors">
      {/* Logo & Title */}
      <div className="flex items-center gap-4">
        <div className="relative group cursor-pointer">
          <div className="relative w-11 h-11 bg-white border-2 border-slate-950 rounded-xl flex items-center justify-center text-slate-900 shadow-[3px_3px_0px_0px_rgba(15,23,42,0.1)] transform group-hover:-rotate-3 transition-transform">
            <Cpu size={26} strokeWidth={2.5} />
          </div>
        </div>
        <div>
          <h1 className="text-xl font-black text-slate-900 tracking-tighter uppercase leading-none mb-1 group cursor-default">
            MindPixels <span className="text-blue-600">Intelligence</span>
          </h1>
          <div className="flex items-center gap-2">
             <div className="w-2 h-2 rounded-full bg-emerald-500 border border-slate-900"></div>
             <span className="text-[10px] font-black text-slate-400 border border-slate-100 px-1.5 py-0.5 rounded-sm uppercase tracking-widest leading-none">V1.2 // COGNITIVE SYNC [ACTIVE]</span>
          </div>
        </div>
      </div>

      {/* Right Side Actions */}
      <div className="flex items-center gap-8">
        {/* Status Badge */}
        <div className={`px-4 py-1.5 rounded-xl border-2 border-slate-950 flex items-center gap-3 transition-all duration-300 shadow-[4px_4px_0px_0px_rgba(15,23,42,0.08)] hover:translate-x-[-1px] hover:translate-y-[-1px] hover:shadow-[5px_5px_0px_0px_rgba(15,23,42,0.12)] ${isProcessing ? 'bg-blue-50' : 'bg-slate-50'}`}>
          <div className={`relative flex items-center justify-center`}>
            <div className={`w-2 h-2 rounded-full border border-slate-900 transition-colors ${isProcessing ? 'bg-blue-600 animate-pulse' : 'bg-slate-300'}`}></div>
          </div>
          <span className="text-[11px] font-black uppercase tracking-widest text-slate-900">
            {isProcessing ? 'Processing Sync' : 'System-Ready'}
          </span>
        </div>

        <div className="h-8 w-[1.5px] bg-slate-200 hidden sm:block"></div>

        {/* GitHub & More */}
        <div className="flex items-center gap-4">
          <button className="flex items-center gap-2 p-2 px-4 rounded-xl border-2 border-slate-950 bg-white text-xs font-black text-slate-900 hover:text-blue-600 hover:border-blue-600 transition-all shadow-[4px_4px_0px_0px_rgba(15,23,42,0.08)] hover:translate-x-[-1px] hover:translate-y-[-1px] hover:shadow-[5px_5px_0px_0px_rgba(15,23,42,0.12)] group">
            <Github size={18} className="group-hover:rotate-12 transition-transform" />
            <span className="hidden lg:inline uppercase tracking-widest">Source</span>
          </button>
          <button className="p-3 bg-slate-950 text-white rounded-xl border-2 border-slate-950 hover:bg-blue-600 hover:border-blue-600 transition-all shadow-[4px_4px_0px_0px_rgba(15,23,42,0.08)] hover:translate-x-[-1px] hover:translate-y-[-1px] hover:shadow-[5px_5px_0px_0px_rgba(15,23,42,0.12)] group">
            <Zap size={18} className="group-hover:scale-110 transition-transform" fill="currentColor" />
          </button>
        </div>
      </div>
    </header>
  );
};
