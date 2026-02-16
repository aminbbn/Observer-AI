import React, { useState } from 'react';
import { Card } from '../ui/Card';
import { Network, Folder, File, ChevronRight, ChevronDown, Download } from '../ui/Icons';
import { SitemapNode } from '../../types';

interface SitemapCardProps {
  data: {
    tree: SitemapNode[];
    json: any;
  };
  className?: string;
}

interface TreeNodeProps {
  node: SitemapNode;
  level?: number;
  isLast?: boolean;
}

const TreeNode: React.FC<TreeNodeProps> = ({ node, level = 0, isLast = false }) => {
  const [isOpen, setIsOpen] = useState(true);
  const hasChildren = node.children && node.children.length > 0;

  return (
    <div className="relative select-none">
      {/* Connecting Lines for nested levels */}
      {level > 0 && (
        <div 
          className="absolute left-0 w-px bg-white/10" 
          style={{ 
            left: `${(level * 20) - 11}px`, 
            top: 0, 
            height: isLast ? '18px' : '100%' 
          }} 
        />
      )}
      {level > 0 && (
        <div 
          className="absolute h-px bg-white/10" 
          style={{ 
            left: `${(level * 20) - 11}px`, 
            top: '18px', 
            width: '10px' 
          }} 
        />
      )}

      <div 
        className={`flex items-center py-1.5 px-2 rounded-lg hover:bg-white/5 cursor-pointer transition-colors group ${hasChildren ? 'text-zinc-200' : 'text-zinc-400'}`}
        style={{ paddingLeft: `${level * 20}px` }}
        onClick={() => hasChildren && setIsOpen(!isOpen)}
      >
        <span className="mr-1.5 opacity-70 w-5 h-5 flex items-center justify-center shrink-0">
          {hasChildren ? (
            isOpen ? <ChevronDown size={14} className="text-zinc-500 group-hover:text-zinc-300" /> : <ChevronRight size={14} className="text-zinc-500 group-hover:text-zinc-300" />
          ) : <div className="w-5" />}
        </span>
        <span className={`mr-2 shrink-0 ${hasChildren ? 'text-primary-400' : 'text-zinc-500'}`}>
          {hasChildren ? <Folder size={15} /> : <File size={15} />}
        </span>
        <span className="text-sm font-mono tracking-tight truncate">{node.name}</span>
      </div>
      
      {hasChildren && isOpen && (
        <div className="relative">
           {/* Vertical line for children group */}
           {/* <div className="absolute left-0 top-0 bottom-0 w-px bg-white/5" style={{ left: `${(level * 20) + 9}px` }} /> */}
           
          {node.children!.map((child, idx) => (
            <TreeNode 
              key={idx} 
              node={child} 
              level={level + 1} 
              isLast={idx === node.children!.length - 1} 
            />
          ))}
        </div>
      )}
    </div>
  );
};

export const SitemapCard: React.FC<SitemapCardProps> = ({ data, className = '' }) => {
  const [view, setView] = useState<'tree' | 'json'>('tree');

  const downloadSitemap = () => {
    const jsonString = JSON.stringify(data.json, null, 2);
    const blob = new Blob([jsonString], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'sitemap.json';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const ActionToggle = () => (
    <div className="flex items-center space-x-2">
      <div className="flex bg-black/40 rounded-lg p-0.5 border border-white/10">
        <button
          onClick={() => setView('tree')}
          className={`px-3 py-1 rounded-md text-xs font-medium transition-all ${view === 'tree' ? 'bg-white/10 text-white shadow-sm' : 'text-zinc-500 hover:text-zinc-300'}`}
        >
          Tree
        </button>
        <button
          onClick={() => setView('json')}
          className={`px-3 py-1 rounded-md text-xs font-medium transition-all ${view === 'json' ? 'bg-white/10 text-white shadow-sm' : 'text-zinc-500 hover:text-zinc-300'}`}
        >
          JSON
        </button>
      </div>
      <button 
        onClick={downloadSitemap}
        className="p-1.5 rounded-lg bg-black/40 border border-white/10 text-zinc-400 hover:text-white hover:bg-white/10 transition-all hover:scale-105 active:scale-95"
        title="Download JSON"
      >
        <Download size={14} />
      </button>
    </div>
  );

  return (
    <Card 
      title="Site Structure" 
      icon={<Network size={18} />} 
      action={<ActionToggle />}
      className={`${className}`}
    >
      <div className="absolute inset-0 flex flex-col">
         {/* Subtle gradient at top to hint scrolling */}
         <div className="h-4 w-full bg-gradient-to-b from-black/20 to-transparent z-10 shrink-0 pointer-events-none" />
         
         <div className="flex-1 overflow-y-auto custom-scrollbar p-4">
            {view === 'tree' ? (
            <div className="space-y-0.5 pb-4">
                {data.tree.map((node, i) => (
                  <TreeNode 
                    key={i} 
                    node={node} 
                    isLast={i === data.tree.length - 1} 
                  />
                ))}
            </div>
            ) : (
            <pre className="text-xs font-mono text-zinc-400 leading-relaxed whitespace-pre-wrap">
                {JSON.stringify(data.json, null, 2)}
            </pre>
            )}
         </div>
         
         {/* Subtle gradient at bottom */}
         <div className="h-4 w-full bg-gradient-to-t from-black/20 to-transparent z-10 shrink-0 pointer-events-none" />
      </div>
    </Card>
  );
};