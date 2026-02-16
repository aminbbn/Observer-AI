import React, { useState, useEffect, useRef } from 'react';
import { Search, Loader2, Zap, Globe, ArrowRight, Activity, Terminal, Lock, Cpu, Network, Shield, Database, Server, Code, Clock } from './ui/Icons';
import { ResultsGrid } from './Analyzer/ResultsGrid';
import { MOCK_RESULT } from '../utils/mockData';
import { MockData } from '../types';

interface AnalyzerProps {
  url: string;
  setUrl: (url: string) => void;
  loading: boolean;
  setLoading: (loading: boolean) => void;
  data: MockData | null;
  setData: (data: MockData | null) => void;
  onRequest?: () => void;
}

// --- Internal Components for Loading Screen ---

const ScrambleText = ({ text, isActive }: { text: string; isActive: boolean }) => {
  const [display, setDisplay] = useState(text);
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()_+-=[]{}|;:,.<>?";

  useEffect(() => {
    if (!isActive) {
        setDisplay(text);
        return;
    }

    let iteration = 0;
    const interval = setInterval(() => {
      setDisplay(
        text
          .split("")
          .map((letter, index) => {
            if (index < iteration) {
              return text[index];
            }
            return chars[Math.floor(Math.random() * chars.length)];
          })
          .join("")
      );

      if (iteration >= text.length) {
        clearInterval(interval);
      }

      iteration += 1 / 2; // Speed of decoding
    }, 30);

    return () => clearInterval(interval);
  }, [text, isActive]);

  return <span>{display}</span>;
};

const NetworkLog = ({ url }: { url: string }) => {
  const [logs, setLogs] = useState<string[]>([]);
  const domain = url ? new URL(url).hostname : 'target-host';

  const possibleHeaders = [
    `GET / HTTP/2.0`,
    `Host: ${domain}`,
    `User-Agent: ObserverAI/Bot 1.0`,
    `Accept: text/html,application/xhtml+xml`,
    `Accept-Encoding: gzip, deflate, br`,
    `Connection: keep-alive`,
    `Upgrade-Insecure-Requests: 1`,
    `Sec-Fetch-Dest: document`,
    `Sec-Fetch-Mode: navigate`,
    `Sec-Fetch-Site: none`,
    `Priority: u=0, i`,
    `TE: trailers`,
    `< 200 OK`,
    `< Content-Type: text/html; charset=UTF-8`,
    `< Server: cloudflare`,
    `< X-Powered-By: Next.js`,
    `< Strict-Transport-Security: max-age=63072000`,
    `< X-Frame-Options: DENY`,
    `< Cache-Control: private, no-cache`,
    `> Handshake Complete`,
    `> TLSv1.3 Authorized`,
  ];

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      setLogs(prev => {
        const nextLog = possibleHeaders[index % possibleHeaders.length];
        index++;
        const newLogs = [...prev, nextLog];
        if (newLogs.length > 10) newLogs.shift();
        return newLogs;
      });
    }, 150);
    return () => clearInterval(interval);
  }, [domain]);

  return (
    <div className="flex flex-col space-y-1 font-mono text-[10px] text-zinc-500 select-none w-48">
      {logs.map((log, i) => (
        <div key={i} className="truncate" style={{ opacity: (i + 1) / 10 }}>
          <span className={log.startsWith('<') ? 'text-emerald-500/80' : log.startsWith('>') ? 'text-primary-500/80' : 'text-zinc-600'}>
            {log.startsWith('<') || log.startsWith('>') ? log.charAt(0) : '>'}
          </span>
          <span className="ml-2">{log.substring(log.startsWith('<') || log.startsWith('>') ? 2 : 0)}</span>
        </div>
      ))}
    </div>
  );
};

const TargetStatus = ({ url }: { url: string }) => {
  const [latency, setLatency] = useState(24);
  const domain = url ? new URL(url).hostname : 'unknown';

  useEffect(() => {
    const interval = setInterval(() => {
      setLatency(prev => Math.max(10, prev + Math.floor(Math.random() * 10) - 5));
    }, 500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col space-y-3 font-mono text-[10px] uppercase tracking-wider text-zinc-500 w-40">
      <div className="flex justify-between items-center border-b border-white/5 pb-1">
        <span>Target</span>
        <span className="text-zinc-300 truncate max-w-[80px] text-right" title={domain}>{domain}</span>
      </div>
      <div className="flex justify-between items-center border-b border-white/5 pb-1">
        <span>IP Addr</span>
        <span className="text-zinc-300">104.21.64.{Math.floor(Math.random() * 255)}</span>
      </div>
      <div className="flex justify-between items-center border-b border-white/5 pb-1">
        <span>Protocol</span>
        <span className="text-primary-400">TLS 1.3 / H2</span>
      </div>
      <div className="flex justify-between items-center border-b border-white/5 pb-1">
        <span>Latency</span>
        <span className="text-emerald-400">{latency}ms</span>
      </div>
      <div className="flex justify-between items-center">
        <span>Server</span>
        <span className="text-zinc-300">nginx</span>
      </div>
      
      {/* Mini Visualizer */}
      <div className="pt-2 flex items-end justify-between h-8 gap-0.5 opacity-60">
        {[...Array(10)].map((_, i) => (
            <div 
                key={i} 
                className="w-full bg-emerald-500/20" 
                style={{ 
                    height: `${Math.random() * 100}%`,
                    animation: `pulse 0.5s infinite ${i * 0.1}s` 
                }} 
            />
        ))}
      </div>
    </div>
  );
};

const PrecisionTimer = () => {
  const [time, setTime] = useState(0);
  const startTimeRef = useRef<number>(0);

  useEffect(() => {
    // Reset start time on mount
    startTimeRef.current = performance.now();
    let frameId: number;

    const update = () => {
      // Calculate elapsed time in ms
      setTime(performance.now() - startTimeRef.current);
      frameId = requestAnimationFrame(update);
    };

    update();
    return () => cancelAnimationFrame(frameId);
  }, []);

  // Time format calculations
  const mins = Math.floor(time / 60000);
  const secs = Math.floor((time % 60000) / 1000);
  const ms = Math.floor(time % 1000);

  return (
    <div className="flex flex-col items-center justify-center mb-8 animate-fade-in w-full">
        <div className="text-[9px] text-zinc-500 uppercase tracking-[0.3em] font-bold mb-2 flex items-center gap-1.5 opacity-80">
            <Activity size={10} className="text-primary-500" />
            Execution_Time
        </div>
        <div className="relative font-mono text-3xl md:text-4xl font-light tracking-wider text-white flex items-baseline bg-zinc-900/40 px-8 py-3 rounded-2xl border border-white/5 backdrop-blur-md shadow-[0_0_30px_-10px_rgba(0,0,0,0.5)] group overflow-hidden">
            {/* Subtle sheen effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:animate-[shimmer_2s_infinite]" />
            
            <span className="text-zinc-500 text-sm mr-3 font-bold select-none self-center bg-white/5 px-1.5 py-0.5 rounded tracking-tight">T+</span>
            
            <span className="tabular-nums relative z-10">{String(mins).padStart(2, '0')}</span>
            <span className="text-zinc-600 text-xl mx-1.5 animate-pulse relative z-10">:</span>
            <span className="tabular-nums relative z-10">{String(secs).padStart(2, '0')}</span>
            <span className="text-zinc-600 text-xl mx-1.5 relative z-10">.</span>
            <span className="text-primary-400 tabular-nums w-[3ch] text-left drop-shadow-[0_0_15px_rgba(99,102,241,0.6)] relative z-10">{String(ms).padStart(3, '0')}</span>
        </div>
    </div>
  );
};

const LoadingSequence = ({ url }: { url: string }) => {
  const [progress, setProgress] = useState(0);
  const [logs, setLogs] = useState<{text: string, icon: any, id: number}[]>([]);
  const [currentStepIndex, setCurrentStepIndex] = useState(0);

  const steps = [
    { text: "Resolving DNS & verifying host...", icon: Globe },
    { text: "Establishing secure TLS handshake...", icon: Lock },
    { text: "Requesting document stream...", icon: Network },
    { text: "Parsing DOM hierarchy & assets...", icon: Database },
    { text: "Rasterizing viewport 1920x1080...", icon: Activity },
    { text: "Extracting semantic entities...", icon: Code },
    { text: "Running NLP sentiment model...", icon: Cpu },
    { text: "Compiling intelligence report...", icon: Zap },
  ];

  useEffect(() => {
    // 1. Smooth Progress Bar
    const progressInterval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) return 100;
        // Non-linear progress for realism
        const diff = 100 - prev;
        const increment = Math.random() * (diff / 10); 
        return prev + increment;
      });
    }, 100);

    // 2. Step Sequencer
    const stepDuration = 3500 / steps.length; // Total time approx 3.5s
    
    // Initial log
    setLogs([{ text: steps[0].text, icon: steps[0].icon, id: 0 }]);

    const stepInterval = setInterval(() => {
      setCurrentStepIndex(prev => {
        const next = prev + 1;
        if (next < steps.length) {
            setLogs(currentLogs => {
                const newLogs = [...currentLogs, { text: steps[next].text, icon: steps[next].icon, id: next }];
                if (newLogs.length > 4) newLogs.shift(); // Keep last 4
                return newLogs;
            });
            return next;
        }
        return prev;
      });
    }, stepDuration);

    return () => {
      clearInterval(progressInterval);
      clearInterval(stepInterval);
    };
  }, []);

  const CurrentIcon = steps[currentStepIndex].icon;

  return (
    <div className="relative w-full max-w-5xl mx-auto flex items-center justify-center p-8">
      
      {/* LEFT TELEMETRY: Network Log */}
      <div className="hidden lg:flex flex-col items-end pr-10 border-r border-white/5 space-y-6 min-h-[200px] justify-center transition-opacity duration-500 animate-fade-in">
         <div className="text-right">
            <h4 className="text-[9px] font-bold text-primary-500/80 uppercase tracking-widest mb-3 flex items-center justify-end gap-2">
                <Activity size={10} />
                Network_Activity
            </h4>
            <NetworkLog url={url} />
         </div>
      </div>

      {/* CENTER HUD */}
      <div className="relative flex flex-col items-center z-10 w-full max-w-md px-8">
        
        {/* Main Spinner Core */}
        <div className="relative w-40 h-40 mb-8">
           {/* Static Decor */}
           <div className="absolute inset-0 border border-zinc-800 rounded-full opacity-20" />
           
           {/* Ring 1: Slow Reverse */}
           <div className="absolute inset-0 rounded-full border border-transparent border-t-zinc-700 border-b-zinc-700 animate-[spin_3s_linear_infinite_reverse] opacity-30" />
           
           {/* Ring 2: Medium Forward with Dashes */}
           <div className="absolute inset-2 rounded-full border border-dashed border-zinc-600/40 animate-[spin_8s_linear_infinite]" />
           
           {/* Ring 3: Fast Pulse Accent */}
           <div className="absolute inset-4 rounded-full border-t-2 border-primary-500/80 border-r-2 border-r-transparent animate-[spin_1.5s_cubic-bezier(0.4,0,0.2,1)_infinite]" />
           
           {/* Ring 4: Inner Glow */}
           <div className="absolute inset-10 rounded-full bg-primary-500/5 blur-xl animate-pulse" />

           {/* Center Icon */}
           <div className="absolute inset-0 flex items-center justify-center">
               <div className="bg-zinc-900 border border-white/10 p-3 rounded-full shadow-[0_0_15px_rgba(99,102,241,0.25)] relative z-10">
                   <CurrentIcon size={24} className="text-primary-400 transition-all duration-300" />
               </div>
           </div>
           
           {/* Orbiting Particles */}
           <div className="absolute inset-0 animate-[spin_4s_linear_infinite]">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1 h-1 bg-emerald-400 rounded-full shadow-[0_0_8px_rgba(16,185,129,0.8)]" />
           </div>
        </div>
        
        {/* PRECISION TIMER */}
        <PrecisionTimer />

        {/* Progress Section */}
        <div className="w-full space-y-4 font-mono">
           {/* Header */}
           <div className="flex justify-between items-center text-[10px] uppercase tracking-[0.2em] text-zinc-400 font-bold mb-1">
               <span className="flex items-center gap-2">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                  </span>
                  System_Scan_Active
               </span>
               <span className="text-primary-400">{Math.floor(progress)}%</span>
           </div>
           
           {/* Segmented Progress Bar */}
           <div className="h-1.5 w-full bg-zinc-900 rounded-full overflow-hidden flex gap-0.5">
               {[...Array(20)].map((_, i) => (
                   <div 
                     key={i} 
                     className={`h-full flex-1 transition-all duration-300 ${
                        (i / 20) * 100 < progress 
                            ? 'bg-primary-500 shadow-[0_0_4px_rgba(99,102,241,0.6)]' 
                            : 'bg-zinc-800'
                     }`} 
                   />
               ))}
           </div>

           {/* Log Console Window */}
           <div className="relative h-24 w-full bg-black/40 rounded-lg border border-white/5 overflow-hidden flex flex-col justify-end p-3 backdrop-blur-sm">
               {/* Scanlines overlay */}
               <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[size:100%_2px,3px_100%] pointer-events-none z-20 opacity-20" />
               
               <div className="flex flex-col space-y-2 z-10">
                   {logs.map((log, i) => (
                       <div 
                         key={log.id} 
                         className={`flex items-center space-x-2 text-xs font-mono transition-all duration-300 ${
                            i === logs.length - 1 ? 'text-white opacity-100' : 'text-zinc-500 opacity-60'
                         }`}
                       >
                           <span className={i === logs.length - 1 ? 'text-primary-500' : 'text-zinc-600'}>{">"}</span>
                           <span className="truncate">
                               {i === logs.length - 1 ? (
                                   <ScrambleText text={log.text} isActive={true} />
                               ) : (
                                   log.text
                               )}
                           </span>
                       </div>
                   ))}
               </div>
           </div>
        </div>
      </div>

      {/* RIGHT TELEMETRY: Target Status */}
      <div className="hidden lg:flex flex-col items-start pl-10 border-l border-white/5 space-y-6 min-h-[200px] justify-center transition-opacity duration-500 animate-fade-in">
        <div>
            <h4 className="text-[9px] font-bold text-primary-500/80 uppercase tracking-widest mb-3 flex items-center gap-2">
                <Shield size={10} />
                Target_Telemetry
            </h4>
            <TargetStatus url={url} />
        </div>
      </div>

    </div>
  );
};

// --- Main Analyzer Component ---

export const Analyzer: React.FC<AnalyzerProps> = ({ 
  url, 
  setUrl, 
  loading, 
  setLoading, 
  data, 
  setData,
  onRequest
}) => {

  const [analysisTime, setAnalysisTime] = useState(0);

  const handleAnalyze = (e: React.FormEvent) => {
    e.preventDefault();
    if (!url) return;
    
    // Trigger usage increment
    if (onRequest) onRequest();

    setLoading(true);
    setData(null);
    const startTime = performance.now();

    // Simulate Network Request - 3.5s to match animation cycle
    setTimeout(() => {
      const endTime = performance.now();
      setAnalysisTime(endTime - startTime);
      setLoading(false);
      setData(MOCK_RESULT);
    }, 3500);
  };

  const handleReset = () => {
    setData(null);
    setUrl('');
  };

  const getDomain = (fullUrl: string) => {
    try {
        const domain = new URL(fullUrl).hostname;
        return domain.startsWith('www.') ? domain.slice(4) : domain;
    } catch (e) {
        return fullUrl;
    }
  };

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex-1 flex flex-col">
      
      {/* 1. Initial Search State */}
      {!data && !loading && (
        <div key="search-view" className="flex-1 flex flex-col justify-center items-center space-y-8">
            
            {/* Hero Text */}
            <div className="text-center space-y-4 max-w-2xl mx-auto">
              <h1 className="text-4xl md:text-6xl font-display font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-br from-white via-zinc-200 to-zinc-500 animate-slide-up-fade opacity-0" style={{ animationDelay: '0.1s' }}>
                Analyze any URL
              </h1>
              <p className="text-zinc-400 text-lg md:text-xl animate-slide-up-fade opacity-0 max-w-lg mx-auto leading-relaxed" style={{ animationDelay: '0.2s' }}>
                Instantly extract structure, content, and gain AI-powered insights from any webpage.
              </p>
            </div>

            {/* Search Bar */}
            <form onSubmit={handleAnalyze} className="relative w-full max-w-xl group animate-slide-up-fade opacity-0" style={{ animationDelay: '0.3s' }}>
                <div className="absolute inset-0 bg-gradient-to-r from-primary-600 to-cyan-500 rounded-2xl blur opacity-20 group-hover:opacity-30 transition duration-700"></div>
                <div className="relative flex items-center bg-zinc-900/40 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl overflow-hidden focus-within:ring-2 focus-within:ring-primary-500/50 focus-within:border-primary-500 transition-all">
                    <div className="pl-5 text-zinc-500">
                      <Search size={22} />
                    </div>
                    <input
                      type="url"
                      placeholder="https://example.com"
                      className="w-full bg-transparent px-5 py-5 text-white placeholder-zinc-500 focus:outline-none font-medium text-lg"
                      value={url}
                      onChange={(e) => setUrl(e.target.value)}
                      required
                    />
                    <button
                      type="submit"
                      className="mr-2 px-6 py-3 bg-zinc-100 hover:bg-white text-zinc-950 font-semibold rounded-xl transition-all flex items-center space-x-2 shadow-lg shadow-zinc-900/20 active:scale-95"
                    >
                        <Zap size={18} className="fill-zinc-950" />
                        <span>Analyze</span>
                    </button>
                </div>
            </form>
        </div>
      )}

      {/* 2. Loading State */}
      {loading && (
        <div key="loading-view" className="flex-1 flex flex-col items-center justify-center animate-fade-in relative z-20">
           {/* Background Grid for Tech Feel */}
           <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,black,transparent)] pointer-events-none" />
           <LoadingSequence url={url} />
        </div>
      )}

      {/* 3. Results State */}
      {!loading && data && (
        <div key="results-view" className="space-y-8 animate-slide-up-fade pb-12">
             {/* New Result Header */}
             <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/10 pb-8 mt-4">
                <div className="space-y-3">
                    <div className="flex items-center space-x-2 text-primary-400 mb-1">
                        <div className="p-1.5 bg-primary-500/10 rounded-md border border-primary-500/20">
                          <Globe size={16} />
                        </div>
                        <span className="text-xs font-bold tracking-wider uppercase">Analysis Report</span>
                    </div>
                    <h2 className="text-3xl md:text-4xl font-display font-bold text-white tracking-tight">
                        {getDomain(url)}
                    </h2>
                    <p className="text-zinc-400 max-w-2xl text-lg leading-relaxed">
                        Full site breakdown including structural hierarchy, visual capture, and AI-driven content assessment.
                    </p>
                </div>

                <div className="flex flex-col md:items-end gap-4">
                    <button 
                        onClick={handleReset}
                        className="group flex items-center space-x-2 px-5 py-3 bg-zinc-900/50 hover:bg-zinc-800/80 backdrop-blur-md border border-white/10 hover:border-white/20 rounded-xl text-zinc-300 transition-all text-sm font-medium hover:shadow-lg active:translate-y-0.5"
                    >
                        <Search size={16} className="text-zinc-500 group-hover:text-zinc-300 transition-colors" />
                        <span>Analyze Another URL</span>
                    </button>
                    
                    <div className="flex items-center gap-2 text-xs font-mono text-zinc-500 bg-zinc-900/50 px-3 py-1.5 rounded-lg border border-white/10 shadow-inner">
                        <Clock size={12} className="text-zinc-400" />
                        <span>Execution: <span className="text-emerald-400 font-bold">{(analysisTime / 1000).toFixed(2)}s</span></span>
                    </div>
                </div>
             </div>

             <ResultsGrid data={data} />
        </div>
      )}

    </div>
  );
};