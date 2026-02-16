import React from 'react';
import { SitemapCard } from './SitemapCard';
import { Card } from '../ui/Card';
import { MockData } from '../../types';
import { 
  ImageIcon, 
  FileText, 
  Cpu, 
  Terminal, 
  Download,
  Palette,
  Sun,
  Moon
} from '../ui/Icons';

interface ResultsGridProps {
  data: MockData;
}

export const ResultsGrid: React.FC<ResultsGridProps> = ({ data }) => {

  const downloadFile = (content: string, filename: string, type: string) => {
    const blob = new Blob([content], { type });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const downloadImage = (url: string) => {
    window.open(url, '_blank');
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-slide-up-fade" style={{ animationDelay: '0.2s' }}>
      
      {/* 
        ROW 1 
        Left: Visual Capture (2 cols)
        Right: AI Analysis (1 col)
      */}
      
      {/* Card: Visual Capture */}
      <Card 
        title="Visual Capture" 
        icon={<ImageIcon size={18} />} 
        action={
          <button 
            onClick={() => downloadImage(data.screenshot)}
            className="flex items-center space-x-1 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/5 hover:border-white/20 text-xs text-zinc-300 hover:text-white transition-all font-medium"
          >
            <Download size={13} />
            <span>Download PNG</span>
          </button>
        }
        className="md:col-span-2 h-[420px]"
      >
        <div className="relative w-full h-full bg-zinc-950 overflow-hidden group">
          {/* Background grid pattern for empty space feeling */}
          <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20"></div>
          
          <img 
            src={data.screenshot} 
            alt="Site Screenshot" 
            className="w-full h-full object-cover object-top opacity-90 transition-transform duration-700 ease-out group-hover:scale-[1.02]" 
          />
          
          {/* Subtle gradient overlay to ensure text readability if we had any */}
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/80 via-transparent to-zinc-950/10 opacity-60" />
          
          {/* Floating badge */}
          <div className="absolute bottom-5 left-5 right-5 flex justify-between items-end">
             <div className="p-3 bg-zinc-950/60 backdrop-blur-md rounded-xl border border-white/10 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 shadow-xl">
                 <div className="flex items-center space-x-2 text-xs text-primary-300 mb-1">
                    <Terminal size={12} />
                    <span className="font-mono tracking-wider">RENDER_COMPLETE</span>
                 </div>
                 <p className="text-sm font-medium text-white">1920x1080 Viewport • Retina 2x</p>
             </div>
          </div>
        </div>
      </Card>

      {/* Card: AI Analysis */}
      <Card 
        title="Observer Intelligence" 
        icon={<Cpu size={18} />} 
        action={
           <button 
            onClick={() => downloadFile(JSON.stringify(data.aiAnalysis, null, 2), 'analysis-report.json', 'application/json')}
            className="p-1.5 text-zinc-500 hover:text-white transition-colors hover:bg-white/5 rounded-lg"
            title="Download Report"
          >
            <Download size={15} />
          </button>
        }
        className="md:col-span-1 h-[420px] flex flex-col border-primary-500/20 shadow-[0_0_40px_-20px_rgba(99,102,241,0.2)]"
      >
        <div className="p-6 flex flex-col h-full">
           
           <div className="mb-6">
              <h4 className="text-[10px] font-bold text-primary-400 uppercase tracking-widest mb-2 flex items-center space-x-2">
                <span className="w-1.5 h-1.5 rounded-full bg-primary-400 animate-pulse"></span>
                <span>Executive Summary</span>
              </h4>
              <p className="text-sm text-zinc-200 leading-relaxed font-light">
                {data.aiAnalysis.summary}
              </p>
           </div>
           
           <div className="grid grid-cols-2 gap-3 mb-6">
             <div className="p-3 rounded-lg bg-white/5 border border-white/5">
                <span className="block text-[10px] text-zinc-500 uppercase font-bold tracking-wider mb-1">Sentiment</span>
                <span className="text-sm font-medium text-emerald-400 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                  {data.aiAnalysis.sentiment}
                </span>
             </div>
             <div className="p-3 rounded-lg bg-white/5 border border-white/5">
                <span className="block text-[10px] text-zinc-500 uppercase font-bold tracking-wider mb-1">UI Verdict</span>
                <span className="text-sm font-medium text-blue-300 truncate" title={data.aiAnalysis.uiVerdict}>
                  {data.aiAnalysis.uiVerdict}
                </span>
             </div>
           </div>

           <div className="mt-auto pt-6 border-t border-white/5">
             <h4 className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-3">Detected Topics</h4>
             <div className="flex flex-wrap gap-2">
               {data.aiAnalysis.topics.map(topic => (
                 <span key={topic} className="px-2.5 py-1 rounded-md bg-zinc-900/50 border border-white/10 text-xs text-zinc-400 hover:border-primary-500/40 hover:text-primary-300 transition-all cursor-default hover:shadow-lg hover:shadow-primary-500/10">
                   #{topic}
                 </span>
               ))}
             </div>
           </div>
        </div>
      </Card>

      {/* 
        ROW 2 
        Left: Theme & Style (1 col)
        Right: Site Structure (2 cols)
      */}

      {/* Card: Theme & Style */}
      <Card
        title="Theme & Style"
        icon={<Palette size={18} />}
        action={
           <button 
            onClick={() => downloadFile(JSON.stringify(data.themeAnalysis, null, 2), 'theme-analysis.json', 'application/json')}
            className="p-1.5 text-zinc-500 hover:text-white transition-colors hover:bg-white/5 rounded-lg"
            title="Download Theme JSON"
          >
            <Download size={15} />
          </button>
        }
        className="md:col-span-1 h-[320px]"
      >
        <div className="p-6 space-y-6 h-full flex flex-col justify-center">
          
          {/* Overall Theme */}
          <div className="flex items-center justify-between p-4 bg-gradient-to-r from-white/5 to-transparent rounded-xl border border-white/5">
             <div className="flex items-center space-x-3">
               <div className={`p-2.5 rounded-lg ${data.themeAnalysis.overallTheme === 'Dark' ? 'bg-indigo-500/20 text-indigo-300 shadow-[0_0_15px_-3px_rgba(99,102,241,0.3)]' : 'bg-amber-500/20 text-amber-300 shadow-[0_0_15px_-3px_rgba(245,158,11,0.3)]'}`}>
                 {data.themeAnalysis.overallTheme === 'Dark' ? <Moon size={18} /> : <Sun size={18} />}
               </div>
               <div>
                 <p className="text-[10px] text-zinc-500 uppercase font-bold tracking-widest">Base Theme</p>
                 <p className="text-base font-semibold text-white tracking-tight">{data.themeAnalysis.overallTheme}</p>
               </div>
             </div>
          </div>

          {/* Color Palette */}
          <div className="space-y-3">
            <h4 className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest pl-1">Palette Extraction</h4>
            
            <div className="space-y-2">
              {/* Primary */}
              <div className="flex items-center justify-between group p-2 rounded-lg hover:bg-white/5 transition-colors cursor-pointer">
                <div className="flex items-center space-x-3">
                   <div 
                      className="w-6 h-6 rounded-md shadow-sm ring-1 ring-white/10" 
                      style={{ backgroundColor: data.themeAnalysis.primaryColor }}
                   />
                   <span className="text-sm font-medium text-zinc-300">Primary</span>
                </div>
                <code className="text-xs font-mono text-zinc-500 group-hover:text-white transition-colors bg-black/20 px-1.5 py-0.5 rounded">{data.themeAnalysis.primaryColor}</code>
              </div>

              {/* Secondary */}
              <div className="flex items-center justify-between group p-2 rounded-lg hover:bg-white/5 transition-colors cursor-pointer">
                <div className="flex items-center space-x-3">
                   <div 
                      className="w-6 h-6 rounded-md shadow-sm ring-1 ring-white/10" 
                      style={{ backgroundColor: data.themeAnalysis.secondaryColor }}
                   />
                   <span className="text-sm font-medium text-zinc-300">Secondary</span>
                </div>
                <code className="text-xs font-mono text-zinc-500 group-hover:text-white transition-colors bg-black/20 px-1.5 py-0.5 rounded">{data.themeAnalysis.secondaryColor}</code>
              </div>

               {/* Background */}
               <div className="flex items-center justify-between group p-2 rounded-lg hover:bg-white/5 transition-colors cursor-pointer">
                <div className="flex items-center space-x-3">
                   <div 
                      className="w-6 h-6 rounded-md shadow-sm ring-1 ring-white/10" 
                      style={{ backgroundColor: data.themeAnalysis.backgroundColor }}
                   />
                   <span className="text-sm font-medium text-zinc-300">Background</span>
                </div>
                <code className="text-xs font-mono text-zinc-500 group-hover:text-white transition-colors bg-black/20 px-1.5 py-0.5 rounded">{data.themeAnalysis.backgroundColor}</code>
              </div>
            </div>
          </div>

        </div>
      </Card>

      {/* Card: Sitemap */}
      <SitemapCard 
        data={data.sitemap} 
        className="md:col-span-2 h-[320px]" 
      />


      {/* 
        ROW 3 
        Content Extraction (3 cols)
      */}
      <Card 
        title="Content Extraction" 
        icon={<FileText size={18} />} 
        action={
          <button 
            onClick={() => downloadFile(data.markdown, 'content.md', 'text/markdown')}
            className="flex items-center space-x-1 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/5 hover:border-white/20 text-xs text-zinc-300 hover:text-white transition-all font-medium"
          >
            <Download size={13} />
            <span>Download MD</span>
          </button>
        }
        className="md:col-span-3 h-[500px]"
      >
        <div className="relative h-full flex flex-col">
            <div className="absolute top-0 left-0 right-0 h-4 bg-gradient-to-b from-black/20 to-transparent z-10 pointer-events-none" />
            <div className="p-8 h-full overflow-y-auto custom-scrollbar bg-black/10">
            <article className="prose prose-invert prose-sm max-w-none prose-headings:text-zinc-100 prose-headings:font-display prose-p:text-zinc-400 prose-a:text-primary-400 prose-ul:text-zinc-400 prose-code:text-primary-300 prose-code:bg-primary-500/10 prose-code:px-1 prose-code:rounded prose-blockquote:border-l-primary-500/50 prose-blockquote:bg-white/5 prose-blockquote:py-1 prose-blockquote:px-4">
                {/* Markdown rendering simulation */}
                {data.markdown.split('\n').map((line, i) => {
                if (line.startsWith('# ')) return <h1 key={i} className="text-3xl font-bold mb-6 pb-2 border-b border-white/10">{line.replace('# ', '')}</h1>;
                if (line.startsWith('## ')) return <h2 key={i} className="text-xl font-semibold mt-8 mb-4 flex items-center"><span className="text-primary-500 mr-2">#</span>{line.replace('## ', '')}</h2>;
                if (line.startsWith('* ')) return <li key={i} className="ml-4 list-disc text-zinc-300 mb-1">{line.replace('* ', '')}</li>;
                if (line === '') return <div key={i} className="h-4" />;
                return <p key={i} className="mb-3 text-zinc-300 leading-relaxed font-light text-base">{line}</p>;
                })}
                {/* Add fake extra content to demonstrate scroll */}
                <h2 className="text-xl font-semibold mt-8 mb-4 flex items-center"><span className="text-primary-500 mr-2">#</span>Technical Deep Dive</h2>
                <p className="mb-3 text-zinc-300 leading-relaxed font-light text-base">
                    The architecture of this platform relies on a distributed system of microservices, ensuring high availability and fault tolerance. By leveraging edge computing, we reduce latency for end-users significantly.
                </p>
                <p className="mb-3 text-zinc-300 leading-relaxed font-light text-base">
                    Data persistence is handled through a multi-model database strategy, optimizing for both relational integrity and document-store flexibility where appropriate.
                </p>
            </article>
            </div>
            <div className="absolute bottom-0 left-0 right-0 h-12 bg-gradient-to-t from-black/40 to-transparent pointer-events-none" />
        </div>
      </Card>
      
    </div>
  );
};