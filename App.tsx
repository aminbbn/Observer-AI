import React, { useState } from 'react';
import { Layout } from './components/Layout';
import { Analyzer } from './components/Analyzer';
import { ApiDocs } from './components/ApiDocs';
import { ViewState, MockData } from './types';

const DAILY_LIMIT_SECONDS = 600; // 10 minutes
const REQUEST_COST_SECONDS = 3;

const App: React.FC = () => {
  const [view, setView] = useState<ViewState>('analyzer');
  
  // Lifted state to persist Analyzer results during navigation
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<MockData | null>(null);

  // Daily Usage State (Mock start at 2m 15s)
  const [usageSeconds, setUsageSeconds] = useState(135);

  const handleRequest = () => {
    setUsageSeconds(prev => Math.min(prev + REQUEST_COST_SECONDS, DAILY_LIMIT_SECONDS));
  };

  return (
    <Layout 
      view={view} 
      setView={setView}
      usageSeconds={usageSeconds}
      limitSeconds={DAILY_LIMIT_SECONDS}
    >
      <div className="w-full flex-1 flex flex-col">
        {view === 'analyzer' ? (
          <Analyzer 
            url={url}
            setUrl={setUrl}
            loading={loading}
            setLoading={setLoading}
            data={data}
            setData={setData}
            onRequest={handleRequest}
          />
        ) : (
          <ApiDocs onRequest={handleRequest} />
        )}
      </div>
    </Layout>
  );
};

export default App;