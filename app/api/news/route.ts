import { NextRequest, NextResponse } from 'next/server'
import { newsService } from '@/lib/api/news'
import { aiService } from '@/lib/api/ai'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '20')
    const watchlist = searchParams.get('watchlist')?.split(',') || []

    let response

    if (watchlist.length > 0) {
      // Get personalized news for watchlist
      response = await newsService.getPersonalizedNews(watchlist, page, limit)
    } else {
      // Get general crypto news
      response = await newsService.getCryptoNews(undefined, page, limit)
    }

    if (!response.success) {
      return NextResponse.json(
        { error: response.error },
        { status: 500 }
      )
    }

    // Process articles with AI if available
    if (response.data) {
      try {
        response.data.articles = await aiService.processArticles(response.data.articles)
      } catch (aiError) {
        console.warn('AI processing failed:', aiError)
        // Continue without AI processing
      }
    }

    return NextResponse.json(response.data)
  } catch (error) {
    console.error('News API error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

