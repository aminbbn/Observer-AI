import { MockData, EndpointDoc } from '../types';

export const MOCK_RESULT: MockData = {
  screenshot: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=2070&auto=format&fit=crop",
  markdown: `# Welcome to Tech Blog

## The Future of AI
AI is changing how we code. Here is why...

* Efficiency
* Creativity

[Read More](#)`,
  aiAnalysis: {
    summary: "This page appears to be a technology blog focused on Artificial Intelligence.",
    sentiment: "Optimistic",
    topics: ["Coding", "Efficiency", "Future Tech"],
    uiVerdict: "Clean and minimal"
  },
  sitemap: {
    tree: [
      {
        name: "Home",
        children: [
          {
            name: "/blog",
            children: [
              { name: "/ai-future" },
              { name: "/web-dev" }
            ]
          },
          { name: "/about" },
          { name: "/contact" }
        ]
      }
    ],
    json: {
      "url": "https://example-tech-blog.com",
      "nodes": [
        {
          "path": "/",
          "type": "root",
          "children": [
            { "path": "/blog", "children": ["/ai-future", "/web-dev"] },
            { "path": "/about" },
            { "path": "/contact" }
          ]
        }
      ]
    }
  },
  themeAnalysis: {
    primaryColor: "#3b82f6", // Blue-500
    secondaryColor: "#10b981", // Emerald-500
    backgroundColor: "#ffffff",
    overallTheme: "Light"
  }
};

export const API_DOCS: EndpointDoc[] = [
  {
    method: 'POST',
    path: '/api/v1/analyze',
    description: 'Trigger a full analysis of a URL. Returns a job ID or full result object containing all metrics.',
    params: [{ name: 'url', type: 'string', desc: 'The target URL to analyze' }],
    response: { status: "success", jobId: "abc-123", eta: "2s" }
  },
  {
    method: 'GET',
    path: '/api/v1/sitemap',
    description: 'Retrieve the sitemap structure in JSON format.',
    params: [{ name: 'url', type: 'string', desc: 'Target URL' }],
    response: { nodes: [{ path: "/", children: [] }] }
  },
  {
    method: 'GET',
    path: '/api/v1/markdown',
    description: 'Extract main content and convert to Markdown.',
    params: [{ name: 'url', type: 'string', desc: 'Target URL' }],
    response: { markdown: "# Title\n\nContent..." }
  },
  {
    method: 'GET',
    path: '/api/v1/screenshot',
    description: 'Get a screenshot of the viewport.',
    params: [{ name: 'url', type: 'string', desc: 'Target URL' }],
    response: { imageUrl: "https://..." }
  },
  {
    method: 'GET',
    path: '/api/v1/ai-summary',
    description: 'Get high-level AI insights including sentiment, topics, and UI verdict.',
    params: [{ name: 'url', type: 'string', desc: 'Target URL' }],
    response: { summary: "...", sentiment: "Positive", uiVerdict: "Clean" }
  },
  {
    method: 'GET',
    path: '/api/v1/theme',
    description: 'Extract color palette (primary, secondary, background) and overall theme mode.',
    params: [{ name: 'url', type: 'string', desc: 'Target URL' }],
    response: { primaryColor: "#3b82f6", secondaryColor: "#10b981", overallTheme: "Light" }
  }
];