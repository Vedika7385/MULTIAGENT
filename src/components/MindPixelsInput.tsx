
import React, { useState, useEffect } from 'react';
import { Search, Send } from 'lucide-react';
import { MindPixelsMascot } from './MindPixelsMascot';

interface MindPixelsInputProps {
  onSearch: (claim: string) => void;
  isProcessing: boolean;
}

export const MindPixelsInput: React.FC<MindPixelsInputProps> = ({ onSearch, isProcessing }) => {
  const [value, setValue] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  const [mascotState, setMascotState] = useState<'idle' | 'typing' | 'focused'>('idle');

  useEffect(() => {
    if (isProcessing) {
        setMascotState('idle');
    } else if (value.length > 0) {
        setMascotState('typing');
    } else if (isFocused) {
        setMascotState('focused');
    } else {
        setMascotState('idle');
    }
  }, [value, isFocused, isProcessing]);

  const handleSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      if (value.trim()) onSearch(value);
  };

  return (
    <div className="w-full flex flex-col items-center gap-6 px-4">
      <div className="flex flex-col lg:flex-row items-center gap-5 lg:gap-8 w-full max-w-5xl">
        
        {/* Unified Search Section */}
        <form 
            onSubmit={handleSubmit} 
            className={`flex-1 flex flex-col md:flex-row items-stretch bg-white border-2 transition-all duration-300 rounded-2xl overflow-hidden shadow-[6px_6px_0px_0px_rgba(15,23,42,0.1)] ${isFocused ? 'border-blue-600 ring-4 ring-blue-50' : 'border-slate-950'}`}
        >
            <div className="relative flex-1 group">
               <div className={`absolute left-6 top-1/2 -translate-y-1/2 transition-colors z-10 ${isFocused ? 'text-blue-600' : 'text-slate-400'}`}>
                 <Search size={22} strokeWidth={2.5} />
               </div>
               
               <input 
                 type="text" 
                 value={value}
                 onChange={(e) => setValue(e.target.value)}
                 onFocus={() => setIsFocused(true)}
                 onBlur={() => setIsFocused(false)}
                 disabled={isProcessing}
                 placeholder="Enter your query..." 
                 className="w-full h-18 pl-16 pr-8 bg-transparent focus:outline-none text-lg font-bold text-slate-900 placeholder:text-slate-400 disabled:opacity-50 tracking-tight"
               />
            </div>

            <button 
              type="submit"
              disabled={isProcessing || !value.trim()}
              className="h-18 px-10 bg-slate-950 hover:bg-slate-900 text-white transition-all flex items-center justify-center gap-3 font-black uppercase tracking-widest text-xs group/btn active:opacity-90 min-w-[200px] border-l-2 border-slate-950 disabled:bg-slate-300 disabled:border-slate-300"
            >
              {isProcessing ? (
                 <span className="flex items-center gap-2">
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                    ANALYZING...
                 </span>
              ) : (
                <>
                   RUN ANALYSIS
                   <Send size={18} strokeWidth={2.5} className="group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform" />
                </>
              )}
            </button>
        </form>

        {/* Mascot Companion (Placed OUTSIDE on the right) */}
        <div className="shrink-0 flex items-center justify-center relative translate-y-[-5px]">
            <MindPixelsMascot state={mascotState} />
        </div>
      </div>

      {/* Suggested Chips Below (Compact) */}
      <div className="flex flex-wrap items-center gap-3 justify-center">
         {[
           'Climate data anomalies', 
           'Solar power 2024', 
           'AI safety framework'
         ].map(chip => (
           <button 
             key={chip} 
             onClick={() => setValue(chip)}
             className="px-4 py-1.5 rounded-full bg-slate-100 hover:bg-white border border-slate-200 hover:border-slate-950 text-[10px] font-bold text-slate-500 hover:text-slate-950 transition-all shadow-sm"
           >
             {chip}
           </button>
         ))}
      </div>
    </div>
);
};
