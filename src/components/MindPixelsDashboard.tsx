
import React, { useState } from 'react';
import { MindPixelsHeader } from './MindPixelsHeader';
import { MindPixelsHero } from './MindPixelsHero';
import { MindPixelsGraph } from './MindPixelsGraph';
import { MindPixelsProcess } from './MindPixelsProcess';
import { MindPixelsMetrics } from './MindPixelsMetrics';
import { MindPixelsInput } from './MindPixelsInput';
import { MindPixelsAlerts } from './MindPixelsAlerts';
import { DataSummaryBox } from './DataSummaryBox';

export const MindPixelsDashboard: React.FC = () => {
  const [isProcessing, setIsProcessing] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [claim, setClaim] = useState('');
  const [confidence, setConfidence] = useState(0);

  const startAnalysis = async (newClaim: string) => {
    setClaim(newClaim);
    setIsProcessing(true);
    setCurrentStep(1);
    setConfidence(0);

    // Simulate Step Progression
    for (let i = 1; i <= 6; i++) {
        setCurrentStep(i);
        if (i === 5) setConfidence(Math.floor(Math.random() * 20 + 75)); // 75-95
        await new Promise(r => setTimeout(r, 2000));
    }

    setIsProcessing(false);
  };

  return (
    <>
      <div className="min-h-screen bg-[#DBECF4] flex flex-col font-sans selection:bg-blue-100 selection:text-blue-900 pb-40 animate-in fade-in duration-1000">
        <MindPixelsHeader isProcessing={isProcessing} />
        
        <main className="max-w-7xl mx-auto w-full px-6 md:px-10">
          <MindPixelsHero isProcessing={isProcessing} />

          {/* Dashboard Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch pt-4">
            
            {/* Main Vis Area (Left 7) */}
            <div className="lg:col-span-12 xl:col-span-8 flex flex-col gap-8">
               <div className="glass-card h-[600px] overflow-hidden flex flex-col relative group">
                  {/* Decoration */}
                  <div className="absolute top-0 right-0 w-32 h-32 bg-blue-50/50 rounded-full blur-3xl group-hover:bg-blue-100 transition-colors pointer-events-none"></div>
                  <MindPixelsGraph isProcessing={isProcessing} />
               </div>

               <MindPixelsMetrics isProcessing={isProcessing} confidence={confidence} />
            </div>

            {/* Sidebar Area (Right 4) */}
            <div className="lg:col-span-12 xl:col-span-4 flex flex-col gap-8">
               <div className="glass-card p-6 h-[480px] flex flex-col">
                  <div className="flex items-center justify-between mb-6 shrink-0 border-b border-slate-100 pb-4">
                      <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Pipeline Progression</h3>
                      <div className="flex gap-1.5 ">
                          {[1,2,3,4,5,6].map(i => (
                              <div key={i} className={`w-1.5 h-1.5 rounded-full transition-colors ${currentStep >= i ? 'bg-blue-500' : 'bg-slate-200'}`}></div>
                          ))}
                      </div>
                  </div>
                  <MindPixelsProcess currentStep={currentStep} isProcessing={isProcessing} />
               </div>

               <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 xl:grid-cols-1 gap-8 flex-1">
                  <div className="glass-card p-8 h-[240px] relative group overflow-hidden">
                      <div className="absolute top-0 right-0 w-24 h-24 bg-rose-50 blur-3xl group-hover:bg-rose-100 transition-colors"></div>
                      <MindPixelsAlerts isProcessing={isProcessing} currentStep={currentStep} />
                  </div>
                  <div className="glass-card p-6 h-[280px] relative group overflow-hidden border-t-2 border-t-emerald-500 shadow-lg shadow-emerald-500/5">
                     <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-50/50 blur-3xl group-hover:bg-emerald-100/50 transition-colors pointer-events-none"></div>
                     <DataSummaryBox />
                  </div>
               </div>
            </div>
          </div>

          {/* Spacer for fixed input */}
          <div className="h-24"></div>
        </main>

        {/* Background Decorator */}
        <div className="fixed bottom-0 left-0 w-[40%] h-[40%] bg-blue-50/10 blur-[150px] rounded-full -z-10 translate-x-[-20%] translate-y-[20%] pointer-events-none"></div>
      </div>

      {/* Truly Fixed Search Bar (Sibling, not child, purely anchored to viewport) */}
      <div className="fixed bottom-10 left-0 right-0 z-[9999] px-6 pointer-events-none select-none">
         <div className="max-w-6xl mx-auto pointer-events-auto">
            {/* Transparent Wrapper (Mascot is now outside the search bar box internally) */}
            <div className="relative overflow-visible group">
               <MindPixelsInput onSearch={startAnalysis} isProcessing={isProcessing} />
            </div>
         </div>
      </div>
    </>
  );
};
