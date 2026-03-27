
import React from 'react';
import { FileText, ChevronRight, Activity, TrendingDown, TrendingUp } from 'lucide-react';
import { mockData } from '../mockData';

export const DataSummaryBox: React.FC = () => {
  // Aggregate some insights
  const labels = mockData.map(e => e.label);
  const topCredibility = Math.max(...mockData.map(e => e.credibility));
  const avgCredibility = (mockData.reduce((acc, c) => acc + c.credibility, 0) / mockData.length * 100).toFixed(1);
  const supportCount = labels.filter(l => l === 'support').length;
  
  return (
    <div className="h-full flex flex-col animate-in fade-in duration-700">
      <div className="flex items-center gap-2 mb-4 shrink-0">
        <div className="p-2 rounded-lg bg-emerald-50 text-emerald-600 border border-emerald-100">
          <FileText size={16} />
        </div>
        <h3 className="text-[10px] font-black uppercase tracking-widest text-slate-400">Ample Data Summary</h3>
      </div>
      
      <div className="flex-1 overflow-y-auto pr-2 space-y-4 scrollbar-thin scrollbar-thumb-slate-200">
        {/* Key Trend */}
        <div className="space-y-1.5 ">
           <div className="flex items-center justify-between text-[10px] font-black uppercase tracking-widest text-slate-800">
              <span>Primary Sentiment</span>
              <span className="text-emerald-600 flex items-center gap-1">
                <TrendingUp size={12} /> Positive
              </span>
           </div>
           <p className="text-[11px] font-medium text-slate-500 leading-relaxed italic">
              "The dataset shows a strong supporting trend towards renewable energy adoption and AI safety frameworks."
           </p>
        </div>

        {/* Breakdown List */}
        <div className="space-y-2 pt-2 border-t border-slate-50">
           <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Aggregate Trust</span>
              <span className="text-xs font-black text-slate-800 tracking-tight">{avgCredibility}%</span>
           </div>
           <div className="w-full h-1 bg-slate-100 rounded-full overflow-hidden">
              <div className="h-full bg-emerald-500 rounded-full" style={{ width: `${avgCredibility}%` }}></div>
           </div>
           
           <div className="grid grid-cols-2 gap-x-4 pt-2">
              <div className="flex items-center justify-between py-1 px-2 rounded bg-slate-50 border border-slate-100/50">
                 <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">Supports</span>
                 <span className="text-[10px] font-black text-slate-800">{supportCount}</span>
              </div>
              <div className="flex items-center justify-between py-1 px-2 rounded bg-slate-50 border border-slate-100/50">
                 <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">Sources</span>
                 <span className="text-[10px] font-black text-slate-800">{new Set(mockData.map(e => e.source)).size}</span>
              </div>
           </div>
        </div>

        {/* Source Insight */}
        <div className="pt-2">
           <div className="text-[9px] font-black uppercase tracking-widest text-slate-400 mb-2">Dominant Authoritative Entities</div>
           <div className="flex flex-wrap gap-1.5">
              {['IRENA', 'WSJ', 'FutureOfLife', 'MIT', 'EU'].map(tag => (
                <span key={tag} className="text-[9px] font-bold px-2 py-0.5 rounded-full bg-slate-100 border border-slate-200 text-slate-500 hover:bg-slate-200 transition-colors cursor-default">
                  {tag}
                </span>
              ))}
           </div>
        </div>
      </div>

      <div className="mt-4 pt-3 border-t border-slate-50 flex items-center justify-between text-[9px] font-black uppercase tracking-widest text-slate-300 italic">
         <span>Last Cluster Sync: Realtime</span>
         <Activity size={12} className="text-emerald-400 animate-pulse" />
      </div>
    </div>
  );
};
