import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const { content, platforms } = await request.json();
    
    if (!content) {
      return NextResponse.json({ error: 'Content is required' }, { status: 400 });
    }

    const platformList = platforms || ['twitter', 'linkedin', 'instagram'];
    
    // Prompt for generating platform-specific posts
    const prompt = `You are a social media content strategist. Given the following content, create engaging, platform-specific posts.

Content:
---
${content.substring(0, 8000)}
---

Create ${platformList.length} posts, one for each platform: ${platformList.join(', ')}

For each platform:
- twitter: Max 280 characters, include hashtags
- linkedin: Professional tone, 100-300 words, include hashtags  
- instagram: Visual-focused, include emoji, hashtags

Respond in JSON format:
{
  "twitter": {"post": "Your Twitter post here", "hashtags": ["hashtag1", "hashtag2"]},
  "linkedin": {"post": "Your LinkedIn post here", "hashtags": ["hashtag1", "hashtag2"]}, 
  "instagram": {"post": "Your Instagram post here", "hashtags": ["hashtag1", "hashtag2"]}
}

Only include the JSON, no other text.`;

    const response = await fetch('https://api.minimax.chat/v1/text/chatcompletion_pro', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${process.env.MINIMAX_API_KEY}`,
      },
      body: JSON.stringify({
        model: 'MiniMax-M2.5',
        messages: [{ role: 'user', content: prompt }],
        temperature: 0.7,
      }),
    });

    const data = await response.json();
    
    if (!data.choices?.[0]?.message?.content) {
      return NextResponse.json({ error: 'Failed to generate content' }, { status: 500 });
    }

    // Parse JSON from response
    let generated;
    try {
      const jsonMatch = data.choices[0].message.content.match(/\{[\s\S]*\}/);
      generated = jsonMatch ? JSON.parse(jsonMatch[0]) : {};
    } catch {
      generated = { twitter: data.choices[0].message.content };
    }

    return NextResponse.json({ posts: generated });
  } catch (error) {
    console.error('Generation error:', error);
    return NextResponse.json({ error: 'Failed to generate posts' }, { status: 500 });
  }
}
