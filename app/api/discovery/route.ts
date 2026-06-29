import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const { query, search_depth = 'standard' } = await request.json();
    if (!query) return NextResponse.json({ error: 'Missing query' }, { status: 400 });

    const tavilyKey = process.env.TAVILY_API_KEY;
    const braveKey = process.env.BRAVE_API_KEY;
    const serpKey = process.env.SERPAPI_KEY;

    // Try Tavily first
    if (tavilyKey) {
      try {
        const res = await fetch('https://api.tavily.com/search', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${tavilyKey}` },
          body: JSON.stringify({ query, search_depth, max_results: 10 }),
        });
        if (res.ok) {
          const data = await res.json();
          return NextResponse.json({ source: 'tavily', results: data.results ?? [] });
        }
      } catch { /* fall through */ }
    }

    // Try Brave as fallback
    if (braveKey) {
      try {
        const res = await fetch(`https://api.search.brave.com/res/v1/web/search?q=${encodeURIComponent(query)}`, {
          headers: { 'Accept': 'application/json', 'X-Subscription-Token': braveKey },
        });
        if (res.ok) {
          const data = await res.json();
          return NextResponse.json({ source: 'brave', results: (data.web?.results ?? []).slice(0, 10) });
        }
      } catch { /* fall through */ }
    }

    // Try SerpAPI as last resort
    if (serpKey) {
      try {
        const res = await fetch(`https://serpapi.com/search.json?q=${encodeURIComponent(query)}&api_key=${serpKey}`);
        if (res.ok) {
          const data = await res.json();
          return NextResponse.json({ source: 'serpapi', results: (data.organic_results ?? []).slice(0, 10) });
        }
      } catch { /* fall through */ }
    }

    return NextResponse.json({ source: 'none', results: [], error: 'No search API key configured. Set TAVILY_API_KEY, BRAVE_API_KEY, or SERPAPI_KEY in .env.local' });
  } catch (err) {
    return NextResponse.json({ error: String(err) }, { status: 500 });
  }
}
