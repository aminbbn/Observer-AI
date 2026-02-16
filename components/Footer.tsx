import React from 'react';
import { Clock } from './ui/Icons';

interface FooterProps {
  usageSeconds: number;
  limitSeconds: number;
}

const FooterUsageWidget: React.FC<{ used: number; limit: number }> = ({ used, limit }) => {
  const percentage = Math.min((used / limit) * 100, 100);
  
  const formatTime = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <div className="flex items-center gap-4 border border-white/10 rounded-xl px-4 py-3 hover:border-white/20 transition-colors duration-300 min-w-[260px] group">
      <div className="h-9 w-9 rounded-lg bg-white/5 border border-white/5 flex items-center justify-center shrink-0 group-hover:bg-primary-500/10 group-hover:border-primary-500/20 transition-all">
         <Clock size={16} className="text-zinc-400 group-hover:text-primary-400 transition-colors" />
      </div>

      <div className="flex flex-col gap-1.5 flex-1">
          <div className="flex justify-between items-center text-[10px] font-bold tracking-widest">
             <span className="text-zinc-500 uppercase group-hover:text-zinc-400 transition-colors">Daily Limit</span>
             <div className="font-mono tabular-nums text-xs text-zinc-300">
                <span>{formatTime(used)}</span>
                <span className="text-zinc-600 mx-1">/</span>
                <span className="text-zinc-500">{formatTime(limit)}</span>
             </div>
          </div>
          <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
             <div 
                className="h-full bg-primary-500 relative transition-all duration-500 shadow-[0_0_10px_rgba(99,102,241,0.4)]"
                style={{ width: `${percentage}%` }}
             />
          </div>
      </div>
    </div>
  );
};

export const Footer: React.FC<FooterProps> = ({ usageSeconds, limitSeconds }) => {
  return (
    <footer className="border-t border-white/5 bg-zinc-950/40 py-8 mt-auto backdrop-blur-md z-10 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex flex-col md:items-start items-center space-y-1">
                <p className="text-xs text-zinc-500 font-mono text-center md:text-left">
                    © 2024 Observer AI Inc.
                </p>
                <p className="text-[10px] text-zinc-600">All systems operational.</p>
            </div>
          
            <FooterUsageWidget used={usageSeconds} limit={limitSeconds} />
        </div>
    </footer>
  );
};