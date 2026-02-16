import React from 'react';
import { ViewState } from '../types';
import { Globe, Code, Menu, X, Zap } from './ui/Icons';
import Grainient from './ui/Grainient';

interface LayoutProps {
  children: React.ReactNode;
  view: ViewState;
  setView: (view: ViewState) => void;
}

export const Layout: React.FC<LayoutProps> = ({ children, view, setView }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  const NavItem = ({ target, label, icon: Icon }: { target: ViewState; label: string; icon: any }) => (
    <button
      onClick={() => {
        setView(target);
        setMobileMenuOpen(false);
      }}
      className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all duration-200 text-sm font-medium ${
        view === target 
          ? 'bg-white/10 text-white shadow-sm ring-1 ring-white/10' 
          : 'text-zinc-400 hover:text-zinc-200 hover:bg-white/5'
      }`}
    >
      <Icon size={18} />
      <span>{label}</span>
    </button>
  );

  return (
    <div className="min-h-screen flex flex-col selection:bg-primary-500/30 selection:text-white relative">
      {/* Background - Grainient */}
      <div className="fixed inset-0 pointer-events-none -z-10">
        <Grainient
          color1="#000000"
          color2="#3b006b"
          color3="#6f5cff"
          timeSpeed={0.25}
          colorBalance={0}
          warpStrength={1}
          warpFrequency={5.8}
          warpSpeed={1.9}
          warpAmplitude={36}
          blendAngle={57}
          blendSoftness={0.52}
          rotationAmount={620}
          noiseScale={2.1}
          grainAmount={0.1}
          grainScale={2}
          grainAnimated={false}
          contrast={1.5}
          gamma={1}
          saturation={1}
          centerX={0}
          centerY={0}
          zoom={1}
          className="opacity-100"
        />
        <div className="absolute inset-0 bg-zinc-950/60" /> {/* Overlay: 60% opacity to ensure text contrast while showing grain */}
      </div>

      {/* Navigation Bar */}
      <nav className="sticky top-0 z-50 border-b border-white/10 bg-zinc-950/60 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            
            {/* Logo */}
            <div className="flex items-center space-x-3 group cursor-pointer" onClick={() => setView('analyzer')}>
              <div className="p-2 bg-gradient-to-tr from-white/10 to-white/5 rounded-lg border border-white/10 group-hover:border-primary-500/50 transition-colors">
                 <Zap size={20} className="text-primary-500 fill-primary-500/20" />
              </div>
              <span className="font-display font-bold text-lg tracking-tight text-zinc-100">
                Observer <span className="text-zinc-500 font-normal">AI</span>
              </span>
            </div>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center space-x-2">
              <NavItem target="analyzer" label="Analyzer" icon={Globe} />
              <div className="w-px h-4 bg-white/10 mx-2" />
              <NavItem target="docs" label="API Reference" icon={Code} />
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <button 
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 text-zinc-400 hover:text-white hover:bg-white/10 rounded-md"
              >
                {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Nav */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-zinc-800 bg-zinc-950/90 backdrop-blur-xl">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              <NavItem target="analyzer" label="Analyzer" icon={Globe} />
              <NavItem target="docs" label="API Reference" icon={Code} />
            </div>
          </div>
        )}
      </nav>

      {/* Main Content */}
      <main className="flex-1 relative overflow-hidden flex flex-col z-10">
         {children}
      </main>

      {/* Footer */}
      <footer className="border-t border-white/5 bg-zinc-950/30 py-8 mt-auto backdrop-blur-sm z-10">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-xs text-zinc-500 font-mono">
            © 2024 Observer AI Inc. All systems operational.
          </p>
        </div>
      </footer>
    </div>
  );
};