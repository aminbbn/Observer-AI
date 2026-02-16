import React, { useState } from 'react';
import { API_DOCS, MOCK_RESULT } from '../utils/mockData';
import { Code, Copy, Check, ChevronDown, ChevronRight, Play, Loader2 } from './ui/Icons';
import { EndpointDoc } from '../types';

const MethodBadge: React.FC<{ method: string }> = ({ method }) => {
  const colors = method === 'POST' 
    ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30' 
    : 'bg-blue-500/20 text-blue-400 border-blue-500/30';
  
  return (
    <span className={`px-2.5 py-1 rounded-md text-xs font-bold border ${colors} backdrop-blur-sm`}>
      {method}
    </span>
  );
};

interface ApiDocsProps {
    onRequest?: () => void;
}

const EndpointItem: React.FC<{ doc: EndpointDoc; delay: number; onRequest?: () => void }> = ({ doc, delay, onRequest }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  
  // Interactive Console State
  const [paramValue, setParamValue] = useState('https://example.com');
  const [isLoading, setIsLoading] = useState(false);
  const [testResponse, setTestResponse] = useState<any>(null);

  const copyCode = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const executeRequest = () => {
    if (onRequest) onRequest(); // Trigger usage limit
    setIsLoading(true);
    setTestResponse(null);

    // Simulate Network Latency and Router Response
    setTimeout(() => {
        let result = {};
        
        switch(doc.path) {
            case '/api/v1/analyze':
                result = { 
                    status: "success", 
                    jobId: "job_" + Math.random().toString(36).substr(2, 9),
                    timestamp: new Date().toISOString(),
                    data: MOCK_RESULT 
                };
                break;
            case '/api/v1/sitemap':
                result = MOCK_RESULT.sitemap;
                break;
            case '/api/v1/markdown':
                result = { 
                    url: paramValue,
                    content_length: MOCK_RESULT.markdown.length,
                    markdown: MOCK_RESULT.markdown 
                };
                break;
            case '/api/v1/screenshot':
                result = { 
                    url: paramValue,
                    width: 1920,
                    height: 1080,
                    imageUrl: MOCK_RESULT.screenshot 
                };
                break;
            case '/api/v1/ai-summary':
                result = MOCK_RESULT.aiAnalysis;
                break;
            case '/api/v1/theme':
                result = MOCK_RESULT.themeAnalysis;
                break;
            default:
                result = { error: "Endpoint implementation not found in mock server." };
        }
        
        setTestResponse(result);
        setIsLoading(false);
    }, 800 + Math.random() * 800); // Random latency between 800ms and 1600ms
  };

  return (
    <div 
      className="border border-white/10 rounded-xl bg-zinc-900/20 backdrop-blur-md overflow-hidden transition-all duration-300 hover:border-white/20 hover:bg-zinc-900/30 animate-slide-up-fade opacity-0"
      style={{ animationDelay: `${delay}s` }}
    >
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between p-4 hover:bg-white/5 transition-colors text-left"
      >
        <div className="flex items-center space-x-4">
          <MethodBadge method={doc.method} />
          <code className="text-sm md:text-base font-mono text-zinc-300">{doc.path}</code>
        </div>
        <div className="text-zinc-500">
          {isOpen ? <ChevronDown size={20} /> : <ChevronRight size={20} />}
        </div>
      </button>

      {isOpen && (
        <div className="border-t border-white/5 p-6 bg-black/20 backdrop-blur-sm space-y-8 animate-fade-in">
          
          {/* Description */}
          <div>
            <p className="text-zinc-300 text-sm leading-relaxed">{doc.description}</p>
          </div>

          {/* Interactive Console */}
          <div className="bg-zinc-950/50 rounded-lg border border-white/10 overflow-hidden shadow-inner">
            <div className="flex items-center justify-between px-4 py-3 border-b border-white/5 bg-white/5">
                <span className="text-xs font-bold text-zinc-400 uppercase tracking-wider flex items-center gap-2">
                    <Play size={12} className="text-primary-400" />
                    Interactive Console
                </span>
                <span className="text-[10px] uppercase font-bold text-zinc-600 bg-zinc-900 px-2 py-0.5 rounded border border-white/5">Mock Server Active</span>
            </div>
            
            <div className="p-4 space-y-4">
                {/* Parameters Input */}
                {doc.params && doc.params.length > 0 && (
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-start">
                        <label className="text-xs font-medium text-zinc-500 pt-3 md:text-right font-mono">
                            {doc.params[0].name} <span className="text-primary-500">*</span>
                        </label>
                        <div className="md:col-span-3">
                            <input 
                                type="text" 
                                value={paramValue}
                                onChange={(e) => setParamValue(e.target.value)}
                                className="w-full bg-zinc-900 border border-white/10 rounded-md px-3 py-2 text-sm text-zinc-200 focus:border-primary-500/50 focus:ring-1 focus:ring-primary-500/50 outline-none transition-all placeholder-zinc-600 font-mono shadow-sm"
                            />
                            <p className="text-xs text-zinc-500 mt-1.5">{doc.params[0].desc}</p>
                        </div>
                    </div>
                )}

                {/* Action Button */}
                <div className="flex justify-end pt-2 border-t border-white/5 mt-4">
                    <button 
                        onClick={executeRequest}
                        disabled={isLoading}
                        className="flex items-center space-x-2 px-4 py-2 bg-primary-600 hover:bg-primary-500 text-white text-xs font-bold uppercase tracking-wide rounded-md transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-primary-900/20 active:translate-y-0.5"
                    >
                        {isLoading ? (
                            <>
                                <Loader2 size={14} className="animate-spin" />
                                <span>Processing...</span>
                            </>
                        ) : (
                            <>
                                <Play size={14} />
                                <span>Execute Request</span>
                            </>
                        )}
                    </button>
                </div>
            </div>

            {/* Live Response Area */}
            {testResponse && (
                <div className="border-t border-white/5 bg-black/40 animate-fade-in">
                    <div className="flex items-center justify-between px-4 py-2 border-b border-white/5 bg-white/5">
                        <div className="flex items-center space-x-3">
                            <span className="text-xs text-emerald-400 font-mono flex items-center gap-1">
                                <div className="w-1.5 h-1.5 rounded-full bg-emerald-500"></div>
                                200 OK
                            </span>
                            <span className="text-xs text-zinc-500 border-l border-white/10 pl-3">application/json</span>
                        </div>
                        <span className="text-xs text-zinc-600 font-mono">142ms</span>
                    </div>
                    <div className="p-4 overflow-x-auto max-h-[300px] custom-scrollbar">
                        <pre className="text-xs font-mono text-zinc-300 leading-relaxed">
                            {JSON.stringify(testResponse, null, 2)}
                        </pre>
                    </div>
                </div>
            )}
          </div>

          {/* Static Example */}
          <div className="opacity-50 hover:opacity-100 transition-opacity duration-300">
             <div className="flex items-center justify-between mb-2">
                <h4 className="text-xs font-bold text-zinc-500 uppercase tracking-wider">Example Schema</h4>
                <button 
                  onClick={() => copyCode(JSON.stringify(doc.response, null, 2))}
                  className="flex items-center space-x-1 text-xs text-zinc-500 hover:text-white transition-colors"
                >
                  {copied ? <Check size={14} className="text-emerald-500" /> : <Copy size={14} />}
                  <span>{copied ? 'Copied' : 'Copy JSON'}</span>
                </button>
             </div>
             <div className="bg-black/40 rounded-lg border border-white/5 p-4 overflow-x-auto">
               <pre className="text-xs font-mono text-zinc-500">
                 {JSON.stringify(doc.response, null, 2)}
               </pre>
             </div>
          </div>
        </div>
      )}
    </div>
  );
};

export const ApiDocs: React.FC<ApiDocsProps> = ({ onRequest }) => {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12 space-y-12">
      <div className="space-y-4 animate-slide-up-fade opacity-0" style={{ animationDelay: '0.1s' }}>
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-primary-500/10 border border-primary-500/20 text-primary-400 text-xs font-medium uppercase tracking-wide backdrop-blur-md">
          <Code size={14} />
          <span>Developer Resource</span>
        </div>
        <h1 className="text-4xl font-display font-bold text-white">API Documentation</h1>
        <p className="text-lg text-zinc-400 leading-relaxed max-w-2xl">
          Integrate Observer AI capabilities directly into your applications. 
          Test endpoints live using the interactive console below.
        </p>
      </div>

      <div className="space-y-4">
        <h2 className="text-xl font-semibold text-white mb-6 animate-slide-up-fade opacity-0" style={{ animationDelay: '0.2s' }}>Endpoints</h2>
        {API_DOCS.map((doc, i) => (
          <EndpointItem key={i} doc={doc} delay={0.3 + (i * 0.1)} onRequest={onRequest} />
        ))}
      </div>
    </div>
  );
};