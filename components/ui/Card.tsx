import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  title?: string;
  icon?: React.ReactNode;
  action?: React.ReactNode;
}

export const Card: React.FC<CardProps> = ({ children, className = '', title, icon, action }) => {
  return (
    <div className={`group relative bg-zinc-900/20 backdrop-blur-xl border border-white/10 rounded-xl overflow-hidden transition-all duration-300 hover:border-white/20 hover:bg-zinc-900/30 shadow-lg flex flex-col ${className}`}>
      {(title || icon) && (
        <div className="flex items-center justify-between px-5 py-4 border-b border-white/5 shrink-0">
          <div className="flex items-center space-x-2 text-zinc-100">
            {icon && <span className="text-primary-400 drop-shadow-[0_0_8px_rgba(99,102,241,0.5)]">{icon}</span>}
            <h3 className="font-display font-medium tracking-wide text-sm uppercase opacity-90">{title}</h3>
          </div>
          {action && <div>{action}</div>}
        </div>
      )}
      <div className="relative flex-1 flex flex-col min-h-0 w-full">
        {children}
      </div>
    </div>
  );
};