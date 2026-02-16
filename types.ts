export interface MockData {
  screenshot: string;
  markdown: string;
  aiAnalysis: {
    summary: string;
    sentiment: 'Positive' | 'Neutral' | 'Negative' | 'Optimistic';
    topics: string[];
    uiVerdict: string;
  };
  sitemap: {
    tree: SitemapNode[];
    json: any;
  };
  themeAnalysis: {
    primaryColor: string;
    secondaryColor: string;
    backgroundColor: string;
    overallTheme: 'Dark' | 'Light';
  };
}

export interface SitemapNode {
  name: string;
  children?: SitemapNode[];
}

export type ViewState = 'analyzer' | 'docs';

export interface EndpointDoc {
  method: 'GET' | 'POST';
  path: string;
  description: string;
  params?: { name: string; type: string; desc: string }[];
  response: object;
}