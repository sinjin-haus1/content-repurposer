import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const { urls } = await request.json();
    
    if (!urls || !Array.isArray(urls)) {
      return NextResponse.json({ error: 'URLs array is required' }, { status: 400 });
    }

    const results = await Promise.all(
      urls.map(async (url: string) => {
        try {
          const response = await fetch('http://localhost:8765/mcp', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              jsonrpc: '2.0',
              id: 1,
              method: 'tools/call',
              params: {
                name: 'scrapling_fetch',
                arguments: { url }
              }
            })
          });

          const data = await response.json();
          const content = data.result?.content || data.result?.text || '';
          
          return { url, success: true, content };
        } catch (error) {
          return { url, success: false, error: 'Failed to fetch' };
        }
      })
    );

    return NextResponse.json({ results });
  } catch (error) {
    console.error('Batch scrape error:', error);
    return NextResponse.json({ error: 'Batch processing failed' }, { status: 500 });
  }
}
