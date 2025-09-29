import { NextRequest, NextResponse } from 'next/server'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const type = searchParams.get('type') || 'default'

    // In a real implementation, you'd generate dynamic images
    // For now, return a simple SVG response

    let svgContent = ''

    switch (type) {
      case 'digest':
        svgContent = `
          <svg width="800" height="600" xmlns="http://www.w3.org/2000/svg">
            <rect width="800" height="600" fill="#0f1419"/>
            <text x="400" y="100" text-anchor="middle" fill="#ffffff" font-size="36" font-weight="bold">
              CryptoPulse AI Digest
            </text>
            <text x="400" y="150" text-anchor="middle" fill="#888888" font-size="18">
              Your personalized crypto news summary
            </text>
            <rect x="50" y="200" width="700" height="300" fill="#1a1a1a" rx="10"/>
            <text x="400" y="250" text-anchor="middle" fill="#ffffff" font-size="24">
              📈 Market Update
            </text>
            <text x="400" y="300" text-anchor="middle" fill="#cccccc" font-size="16">
              BTC up 2.5% | ETH up 1.8% | Market sentiment: Bullish
            </text>
            <text x="400" y="350" text-anchor="middle" fill="#cccccc" font-size="16">
              3 new articles in your digest
            </text>
          </svg>
        `
        break

      case 'added':
        svgContent = `
          <svg width="800" height="600" xmlns="http://www.w3.org/2000/svg">
            <rect width="800" height="600" fill="#0f1419"/>
            <circle cx="400" cy="200" r="50" fill="#22c55e"/>
            <text x="400" y="215" text-anchor="middle" fill="#ffffff" font-size="36">✓</text>
            <text x="400" y="300" text-anchor="middle" fill="#ffffff" font-size="28" font-weight="bold">
              Asset Added!
            </text>
            <text x="400" y="340" text-anchor="middle" fill="#cccccc" font-size="18">
              BTC has been added to your watchlist
            </text>
            <text x="400" y="380" text-anchor="middle" fill="#888888" font-size="14">
              You'll now receive personalized news about Bitcoin
            </text>
          </svg>
        `
        break

      default:
        svgContent = `
          <svg width="800" height="600" xmlns="http://www.w3.org/2000/svg">
            <rect width="800" height="600" fill="#0f1419"/>
            <text x="400" y="150" text-anchor="middle" fill="#ffffff" font-size="42" font-weight="bold">
              CryptoPulse AI
            </text>
            <text x="400" y="200" text-anchor="middle" fill="#888888" font-size="20">
              AI-Powered Crypto News
            </text>
            <circle cx="200" cy="350" r="30" fill="#f59e0b"/>
            <text x="200" y="360" text-anchor="middle" fill="#ffffff" font-size="20">📈</text>
            <circle cx="400" cy="350" r="30" fill="#22c55e"/>
            <text x="400" y="360" text-anchor="middle" fill="#ffffff" font-size="20">🤖</text>
            <circle cx="600" cy="350" r="30" fill="#3b82f6"/>
            <text x="600" y="360" text-anchor="middle" fill="#ffffff" font-size="20">📰</text>
            <text x="400" y="450" text-anchor="middle" fill="#cccccc" font-size="18">
              Personalized • AI-Powered • Real-time
            </text>
            <text x="400" y="480" text-anchor="middle" fill="#888888" font-size="14">
              Tap to explore your crypto digest
            </text>
          </svg>
        `
    }

    return new NextResponse(svgContent, {
      headers: {
        'Content-Type': 'image/svg+xml',
        'Cache-Control': 'public, max-age=300'
      }
    })
  } catch (error) {
    console.error('Frame image API error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

