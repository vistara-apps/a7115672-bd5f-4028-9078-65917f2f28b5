import { NextRequest } from 'next/server';

export async function GET(request: NextRequest) {
  // Simple OG image generation - in production, use a library like @vercel/og
  const { searchParams } = new URL(request.url);
  const title = searchParams.get('title') || 'CryptoPulse AI';
  const description = searchParams.get('description') || 'Your AI-powered crypto news digest';

  // For now, return a simple SVG as placeholder
  const svg = `
    <svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style="stop-color:#1a1a2e;stop-opacity:1" />
          <stop offset="100%" style="stop-color:#16213e;stop-opacity:1" />
        </linearGradient>
      </defs>
      <rect width="1200" height="630" fill="url(#bg)"/>
      <circle cx="150" cy="150" r="60" fill="#f59e0b" opacity="0.2"/>
      <circle cx="1050" cy="480" r="80" fill="#3b82f6" opacity="0.1"/>
      <text x="600" y="280" text-anchor="middle" fill="#ffffff" font-family="Inter, sans-serif" font-size="48" font-weight="bold">
        ${title}
      </text>
      <text x="600" y="340" text-anchor="middle" fill="#cccccc" font-family="Inter, sans-serif" font-size="24">
        ${description}
      </text>
      <text x="600" y="400" text-anchor="middle" fill="#888888" font-family="Inter, sans-serif" font-size="18">
        Powered by Base • Built for Farcaster
      </text>
    </svg>
  `;

  return new Response(svg, {
    headers: {
      'Content-Type': 'image/svg+xml',
      'Cache-Control': 'public, max-age=3600',
    },
  });
}

