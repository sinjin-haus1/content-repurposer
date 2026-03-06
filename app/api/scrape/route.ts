import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const { url } = await request.json();
    
    if (!url) {
      return NextResponse.json({ error: 'URL is required' }, { status: 400 });
    }

    // Use scrapling MCP server to fetch content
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
    
    // Extract content from scrapling response
    const content = data.result?.content || data.result?.text || '';
    
    return NextResponse.json({ content });
  } catch (error) {
    console.error('Scrape error:', error);
    return NextResponse.json({ error: 'Failed to fetch URL' }, { status: 500 });
  }
}
