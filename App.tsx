import React, { useState } from 'react';
import { Layout } from './components/Layout';
import { Analyzer } from './components/Analyzer';
import { ApiDocs } from './components/ApiDocs';
import { ViewState, MockData } from './types';

const App: React.FC = () => {
  const [view, setView] = useState<ViewState>('analyzer');
  
  // Lifted state to persist Analyzer results during navigation
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<MockData | null>(null);

  return (
    <Layout view={view} setView={setView}>
      <div className="w-full flex-1 flex flex-col">
        {view === 'analyzer' ? (
          <Analyzer 
            url={url}
            setUrl={setUrl}
            loading={loading}
            setLoading={setLoading}
            data={data}
            setData={setData}
          />
        ) : (
          <ApiDocs />
        )}
      </div>
    </Layout>
  );
};

export default App;