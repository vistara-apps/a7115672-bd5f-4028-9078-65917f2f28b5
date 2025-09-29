import { NextRequest, NextResponse } from 'next/server'
import { farcasterService } from '@/lib/api/farcaster'
import { newsService } from '@/lib/api/news'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    // Validate frame message
    if (!farcasterService.validateFrameMessage(body)) {
      return NextResponse.json(
        { error: 'Invalid frame message' },
        { status: 400 }
      )
    }

    const frameData = farcasterService.parseFrameData(body)
    const { buttonIndex } = frameData

    // Get user's watchlist (mock for now)
    const watchlist = ['BTC', 'ETH'] // In production, get from user's data

    // Get latest news
    const newsResponse = await newsService.getPersonalizedNews(watchlist, 1, 3)

    let imageUrl = `${process.env.NEXT_PUBLIC_APP_URL}/api/frame/image`
    let buttons = []
    let state = {}

    switch (buttonIndex) {
      case 1: // View Full Digest
        imageUrl = `${process.env.NEXT_PUBLIC_APP_URL}/api/frame/image?type=digest`
        buttons = [
          {
            label: 'Open App',
            action: 'link',
            target: process.env.NEXT_PUBLIC_APP_URL
          },
          {
            label: 'Add to Watchlist',
            action: 'post'
          }
        ]
        break

      case 2: // Add to Watchlist
        // Mock adding asset - in production, update user's watchlist
        imageUrl = `${process.env.NEXT_PUBLIC_APP_URL}/api/frame/image?type=added`
        buttons = [
          {
            label: 'View Digest',
            action: 'post'
          }
        ]
        break

      default: // Default view
        buttons = [
          {
            label: 'View Full Digest',
            action: 'post'
          },
          {
            label: 'Add BTC to Watchlist',
            action: 'post'
          }
        ]
    }

    const frameResponse = farcasterService.createFrameResponse(
      imageUrl,
      buttons,
      undefined,
      state
    )

    return NextResponse.json(frameResponse)
  } catch (error) {
    console.error('Frame API error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

