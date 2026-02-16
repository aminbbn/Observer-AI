import React, { useState } from 'react';
import { ViewState } from '../types';
import Grainient from './ui/Grainient';
import { Header } from './Header';
import { Footer } from './Footer';

interface LayoutProps {
  children: React.ReactNode;
  view: ViewState;
  setView: (view: ViewState) => void;
  usageSeconds: number;
  limitSeconds: number;
}

export const Layout: React.FC<LayoutProps> = ({ children, view, setView, usageSeconds, limitSeconds }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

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

      <Header 
        view={view} 
        setView={setView} 
        mobileMenuOpen={mobileMenuOpen} 
        setMobileMenuOpen={setMobileMenuOpen} 
      />

      {/* Main Content */}
      <main className="flex-1 relative flex flex-col z-10">
         {children}
      </main>

      <Footer usageSeconds={usageSeconds} limitSeconds={limitSeconds} />
    </div>
  );
};