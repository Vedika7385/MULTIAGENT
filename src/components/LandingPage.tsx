
import React, { useState } from 'react';
import { Github, FileText, ArrowRight, AlertTriangle, Monitor, Layers, PlayCircle, BarChart, Settings } from 'lucide-react';

interface LandingPageProps {
  onStart: (claim: string) => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onStart }) => {
  const [input, setInput] = useState('');

  const steps = [
    { num: '01', title: 'Knowledge Graph Construction', desc: 'Real-time entity extraction & GraphRAG building' },
    { num: '02', title: 'Environment Setup', desc: 'Agent profiling & simulation parameter injection' },
    { num: '03', title: 'Simulation Launch', desc: 'Multi-platform predictive modeling & memory updates' },
    { num: '04', title: 'Report Generation', desc: 'Summary synthesis by specialized ReportAgents' },
    { num: '05', title: 'Deep Interaction', desc: 'Direct dialogue with world agents & reports' },
  ];

  return (
    <div className="min-h-screen bg-[#fcfcfc] text-slate-900 font-sans selection:bg-blue-100 overflow-x-hidden">
      {/* Header */}
      <header className="h-16 px-8 flex items-center justify-between bg-white border-b border-slate-100 sticky top-0 z-50">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center -rotate-3">
            <span className="text-white font-black italic text-lg leading-none">M</span>
          </div>
          <span className="text-xl font-bold tracking-tight text-slate-800">MiroFish</span>
        </div>
        <a href="#" className="flex items-center gap-2 text-sm font-bold text-slate-600 hover:text-slate-900 transition-colors">
          <Github size={16} />
          Star on GitHub
          <ArrowRight size={14} className="-rotate-45" />
        </a>
      </header>

      <main className="max-w-7xl mx-auto px-8 pt-20 pb-32 grid md:grid-cols-2 gap-20 items-start">
        {/* Left Side: Status and Steps */}
        <div className="space-y-12 animate-in slide-in-from-left-8 duration-700">
          <div>
            <div className="flex items-center gap-2 text-slate-400 text-xs font-bold uppercase tracking-widest mb-6 px-1">
              <span className="w-2 h-2 rounded-full bg-slate-200"></span>
              System Status
            </div>
            <h1 className="text-5xl font-black text-slate-900 mb-4 tracking-tighter leading-tight">
              System Ready
            </h1>
            <p className="text-lg text-slate-500 font-medium tracking-tight">
              The engine is prepared. You can begin the intelligence simulation.
            </p>
          </div>

          <div className="space-y-8">
            <div className="flex items-center gap-2 text-slate-400 text-xs font-bold uppercase tracking-widest px-1">
              <Monitor size={14} />
              Workflow Steps
            </div>
            {steps.map((step) => (
              <div key={step.num} className="flex gap-6 group">
                <span className="text-xl font-black italic text-slate-200 group-hover:text-blue-500 transition-colors duration-300">
                  {step.num}
                </span>
                <div>
                  <h4 className="text-base font-black text-slate-800 tracking-tight mb-1 uppercase">
                    {step.title}
                  </h4>
                  <p className="text-xs font-medium text-slate-400">
                    {step.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Side: Input Card */}
        <div className="animate-in slide-in-from-right-8 duration-700">
          <div className="bg-white border border-slate-100 rounded-lg shadow-sm overflow-hidden">
            <div className="p-10 space-y-10">
              {/* Card Step 01 */}
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-[10px] font-black text-slate-300 uppercase tracking-widest">
                    01 / Reality Seeds
                  </div>
                  <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest">PDF</span>
                </div>
                <div className="w-full flex items-center justify-between p-4 rounded border border-slate-100 bg-slate-50/50 group cursor-pointer hover:border-blue-200 transition-all">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-slate-100 rounded flex items-center justify-center text-blue-500">
                      <FileText size={20} />
                    </div>
                    <span className="text-sm font-bold text-slate-600 truncate max-w-[200px]">Knowledge_Base_Index_v2.pdf</span>
                  </div>
                  <div className="w-8 h-8 rounded border border-slate-200 flex items-center justify-center group-hover:bg-blue-600 group-hover:border-blue-600 group-hover:text-white transition-all text-slate-400">
                    <ArrowRight size={14} className="rotate-90" />
                  </div>
                </div>
              </div>

              {/* Separator */}
              <div className="relative flex items-center justify-center">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-slate-50"></div>
                </div>
                <span className="relative bg-white px-4 text-[9px] font-black italic text-slate-300 uppercase tracking-widest">Input Parameters</span>
              </div>

              {/* Card Step 02 */}
              <div className="space-y-6">
                <div className="flex items-center gap-2 text-[10px] font-black text-slate-300 uppercase tracking-widest">
                  &gt;_ 02 / Simulation Requirement
                </div>
                <div className="relative">
                  <textarea
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Enter your investigation claim or simulated scenario..."
                    className="w-full h-40 p-6 bg-slate-50/50 border border-slate-100 rounded focus:ring-2 focus:ring-blue-100 focus:outline-none text-sm font-medium text-slate-700 placeholder:text-slate-300 resize-none transition-all leading-relaxed"
                  ></textarea>
                  <div className="absolute bottom-4 right-4 text-[9px] font-black italic text-slate-200 uppercase tracking-widest">
                    Engine: MiroFish-v0.1
                  </div>
                </div>
              </div>

              {/* CTA */}
              <div className="pt-2">
                <button 
                  onClick={() => onStart(input)}
                  disabled={!input}
                  className="w-full flex items-center justify-between p-6 rounded-lg bg-white border border-slate-100 hover:shadow-xl hover:border-blue-200 transition-all group disabled:opacity-50 disabled:cursor-not-allowed group"
                >
                  <span className="text-xl font-black text-slate-800 tracking-tighter uppercase group-hover:text-blue-600 transition-colors">Start Experience</span>
                  <div className="flex items-center gap-2">
                    <span className="text-blue-600 font-bold text-2xl group-hover:translate-x-2 transition-transform">&rarr;</span>
                  </div>
                </button>
              </div>
            </div>

            {/* Warning Banner */}
            <div className="bg-amber-50/50 border-t border-amber-100 p-4 flex items-center gap-4">
              <div className="flex items-center text-amber-500 gap-2 shrink-0">
                <AlertTriangle size={16} />
              </div>
              <p className="text-[10px] font-bold text-amber-700 leading-tight">
                NOTICE: This page is currently a high-fidelity interaction demo. Deep interaction with simulated agents requires active GPU-acceleration and LLM-seed tokens.
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};
