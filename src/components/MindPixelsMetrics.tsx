
import React from 'react';
import { Database, Search, Activity, Clock } from 'lucide-react';

interface MindPixelsMetricsProps {
    isProcessing: boolean;
    confidence: number;
}

export const MindPixelsMetrics: React.FC<MindPixelsMetricsProps> = ({ isProcessing, confidence }) => {
    const metrics = [
        { 
            label: 'Total Sources Analyzed', 
            val: isProcessing ? '427+' : '0', 
            icon: <Database size={18} className="text-black" strokeWidth={3} />,
            trend: '+12.4% / hour'
        },
        { 
            label: 'Evidence Count', 
            val: isProcessing ? '1,504' : '0', 
            icon: <Search size={18} className="text-black" strokeWidth={3} />,
            trend: 'High Consistency'
        },
        { 
            label: 'Confidence Score', 
            val: isProcessing ? `${confidence}%` : '0%', 
            icon: <Activity size={18} className="text-black" strokeWidth={3} />,
            trend: 'Bayesian Filtered'
        },
        { 
            label: 'Processing Time', 
            val: isProcessing ? '1.8s' : '0.0s', 
            icon: <Clock size={18} className="text-black" strokeWidth={3} />,
            trend: '< 500ms / node'
        },
    ];

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {metrics.map(metric => (
                <div key={metric.label} className="glass-card p-8 flex flex-col justify-between group overflow-hidden relative min-h-[160px]">
                    <div className="space-y-4 relative z-10">
                        <div className="flex items-center justify-between">
                            <div className="w-10 h-10 rounded-lg bg-white border-2 border-black flex items-center justify-center text-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-transform group-hover:-rotate-6">
                                {metric.icon}
                            </div>
                            <div className="flex flex-col items-end">
                                <span className="text-[10px] font-black uppercase tracking-widest text-black/40">{metric.label}</span>
                                <span className="text-[9px] font-black text-black uppercase tracking-widest italic mt-1">{metric.trend}</span>
                            </div>
                        </div>
                        <h4 className="text-4xl font-black text-black tracking-tighter leading-none">{metric.val}</h4>
                    </div>
                </div>
            ))}
        </div>
    );
};
