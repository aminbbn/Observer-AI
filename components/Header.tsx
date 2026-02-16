import React from 'react';
import { ViewState } from '../types';
import { Zap, Code, Menu, X, ChevronRight, ArrowRight } from './ui/Icons';

interface HeaderProps {
  view: ViewState;
  setView: (view: ViewState) => void;
  mobileMenuOpen: boolean;
  setMobileMenuOpen: (open: boolean) => void;
}

export const Header: React.FC<HeaderProps> = ({ view, setView, mobileMenuOpen, setMobileMenuOpen }) => {
  
  return (
    <nav className="sticky top-0 z-50 border-b border-white/5 bg-zinc-950/80 backdrop-blur-xl supports-[backdrop-filter]:bg-zinc-950/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Left: Logo (Navigates to Home/Analyzer) */}
          <div className="flex items-center justify-start">
            <div className="flex items-center space-x-3 group cursor-pointer" onClick={() => { setView('analyzer'); setMobileMenuOpen(false); }}>
                <div className="p-2 bg-zinc-900 rounded-xl border border-white/10 group-hover:border-primary-500/50 transition-colors shadow-lg shadow-black/20">
                    <Zap size={20} className="text-primary-500 fill-primary-500/20" />
                </div>
                <span className="font-display font-bold text-lg tracking-tight text-zinc-100">
                    Observer <span className="text-zinc-600 font-medium ml-0.5">AI</span>
                </span>
            </div>
          </div>

          {/* Right: API Reference (Desktop) & Mobile Toggle */}
          <div className="flex items-center gap-4">
             {/* Desktop API Link */}
             <button 
                onClick={() => setView('docs')}
                className={`hidden md:flex items-center space-x-2 px-4 py-2 rounded-lg transition-all duration-300 text-sm font-medium border ${
                    view === 'docs' 
                    ? 'bg-zinc-800 text-white border-white/10 shadow-inner' 
                    : 'bg-transparent border-transparent text-zinc-400 hover:text-white hover:bg-white/5'
                }`}
             >
                <Code size={16} className={view === 'docs' ? 'text-primary-400' : 'text-zinc-500'} />
                <span>API Reference</span>
             </button>

             {/* Mobile Menu Button */}
             <div className="md:hidden">
                <button 
                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    className="p-2 text-zinc-400 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
                >
                    {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>
          </div>

        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-zinc-800 bg-zinc-950/95 backdrop-blur-xl absolute w-full z-50 animate-fade-in shadow-2xl">
          <div className="px-4 pt-4 pb-6 space-y-2">
            <button
                onClick={() => { setView('docs'); setMobileMenuOpen(false); }}
                className={`w-full flex items-center justify-between px-4 py-3 rounded-xl transition-all border ${
                    view === 'docs' 
                    ? 'bg-zinc-900 text-white border-white/10 shadow-lg' 
                    : 'text-zinc-400 hover:bg-white/5 border-transparent'
                }`}
            >
                <div className="flex items-center space-x-3">
                    <Code size={18} className={view === 'docs' ? 'text-primary-400' : 'text-zinc-500'} />
                    <span className="font-medium">API Reference</span>
                </div>
                <ArrowRight size={16} className="opacity-50" />
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};