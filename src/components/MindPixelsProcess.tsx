
import React from 'react';
import { 
  Puzzle, 
  Search, 
  Database, 
  BarChart3, 
  Scale, 
  FileText,
  CheckCircle2,
  Clock,
  ArrowRight
} from 'lucide-react';

interface MindPixelsProcessProps {
  currentStep: number;
  isProcessing: boolean;
}

export const MindPixelsProcess: React.FC<MindPixelsProcessProps> = ({ currentStep, isProcessing }) => {
  const steps = [
    { 
      id: 1, 
      icon: <Puzzle size={20} />, 
      title: 'Query Understanding', 
      desc: 'Neural parsing of intent & syntax',
      status: 'Parsing Context...'
    },
    { 
      id: 2, 
      icon: <Search size={20} />, 
      title: 'Search Planning', 
      desc: 'Heuristic query optimization',
      status: 'Indexing Sources...'
    },
    { 
      id: 3, 
      icon: <Database size={20} />, 
      title: 'Information Retrieval', 
      desc: 'API/Scraper data extraction',
      status: 'Extracting Data...'
    },
    { 
      id: 4, 
      icon: <BarChart3 size={20} />, 
      title: 'Evidence Classification', 
      desc: 'Semantic support/contradiction',
      status: 'Labeling Vectors...'
    },
    { 
      id: 5, 
      icon: <Scale size={20} />, 
      title: 'Confidence Estimation', 
      desc: 'Bayesian agreement weighted',
      status: 'Calculating Ratio...'
    },
    { 
      id: 6, 
      icon: <FileText size={20} />, 
      title: 'Final Report', 
      desc: 'Neural synthesis of verdict',
      status: 'Generating PDF...'
    },
  ];

  return (
    <div className="space-y-4 p-2 overflow-y-auto scrollbar-hide max-h-full">
      {steps.map((step, idx) => {
        const isActive = isProcessing && currentStep === idx + 1;
        const isCompleted = isProcessing && currentStep > idx + 1;
        const isIdle = !isProcessing;

        return (
          <div 
            key={step.id} 
            className={`glass-card p-5 group flex items-start gap-4 transition-all duration-500 overflow-hidden relative ${isActive ? 'ring-2 ring-blue-500/20 translate-x-2 border-blue-200' : 'opacity-80'}`}
          >
            {/* Status Indicator */}
            <div className={`w-1 h-full absolute left-0 top-0 transition-all ${isActive ? 'bg-blue-500' : isCompleted ? 'bg-emerald-500' : 'bg-transparent'}`}></div>

            {/* Step Icon */}
            <div className={`p-3 rounded-2xl flex items-center justify-center transition-all ${isActive ? 'bg-blue-500 text-white shadow-lg shadow-blue-500/30 rotate-3' : isCompleted ? 'bg-emerald-50 text-emerald-500' : 'bg-slate-50 text-slate-400 group-hover:bg-slate-100 group-hover:text-slate-600'}`}>
               {isCompleted ? <CheckCircle2 size={20} /> : step.icon}
            </div>

            {/* Content */}
            <div className="flex-1 min-w-0">
               <div className="flex items-center justify-between mb-1">
                 <h4 className={`text-sm font-black tracking-tight uppercase ${isActive ? 'text-blue-600' : 'text-slate-800'}`}>
                   Step 0{step.id}: {step.title}
                 </h4>
                 {isActive && (
                    <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-blue-50 text-[9px] font-black text-blue-500 uppercase animate-pulse">
                        <Clock size={10} />
                        Active
                    </div>
                 )}
               </div>
               <p className="text-xs font-medium text-slate-400 group-hover:text-slate-500 transition-colors">{step.desc}</p>
               
               {/* Progress Detail (Specific to Step 4/5/6) */}
               {isActive && step.id === 4 && (
                  <div className="mt-4 flex gap-4 animate-in fade-in slide-in-from-top-1">
                     <div className="flex flex-col">
                        <span className="text-[9px] font-black text-emerald-500 uppercase tracking-widest">Support</span>
                        <span className="text-lg font-black text-slate-800 tracking-tighter leading-none">12</span>
                     </div>
                     <div className="flex flex-col">
                        <span className="text-[9px] font-black text-red-500 uppercase tracking-widest">Contradict</span>
                        <span className="text-lg font-black text-slate-800 tracking-tighter leading-none">3</span>
                     </div>
                     <div className="flex flex-col">
                        <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Neutral</span>
                        <span className="text-lg font-black text-slate-800 tracking-tighter leading-none">5</span>
                     </div>
                  </div>
               )}

               {isActive && step.id === 5 && (
                  <div className="mt-4 space-y-2 animate-in fade-in slide-in-from-top-1">
                      <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                        <div className="h-full bg-blue-500 w-[78%] animate-in slide-in-from-left duration-1000"></div>
                      </div>
                      <div className="flex justify-between text-[9px] font-black tracking-widest text-slate-400 uppercase">
                         <span>Agreement Ratio: 82.4%</span>
                         <span className="text-blue-500">Confidence: 78%</span>
                      </div>
                  </div>
               )}

                {isActive && step.id === 6 && (
                  <div className="mt-4 p-3 rounded-xl bg-slate-900 text-white animate-in zoom-in-95 duration-500">
                     <span className="text-[9px] font-black uppercase tracking-widest text-blue-400 mb-1 block">Conclusion Synthesis</span>
                     <p className="text-[11px] font-medium leading-relaxed opacity-80 italic">"Probable match found in Reuters & WHO archives. High consensus on core claim syntax."</p>
                  </div>
               )}
            </div>
            
            {/* Hover Arrow */}
            <div className="absolute right-4 bottom-4 opacity-0 group-hover:opacity-20 transition-opacity">
               <ArrowRight size={24} />
            </div>
          </div>
        );
      })}
    </div>
  );
};
