import axios from 'axios'
import type { NewsArticle, NewsApiResponse, ApiResponse } from '@/lib/types'

// NewsAPI client
class NewsAPIClient {
  private apiKey: string
  private baseUrl = 'https://newsapi.org/v2'

  constructor(apiKey: string) {
    this.apiKey = apiKey
  }

  async getCryptoNews(
    query = 'cryptocurrency OR crypto OR blockchain',
    page = 1,
    pageSize = 20
  ): Promise<NewsApiResponse> {
    try {
      const response = await axios.get(`${this.baseUrl}/everything`, {
        params: {
          q: query,
          apiKey: this.apiKey,
          page,
          pageSize,
          sortBy: 'publishedAt',
          language: 'en'
        }
      })

      const articles: NewsArticle[] = response.data.articles.map((article: any) => ({
        articleId: article.url, // Use URL as unique ID
        title: article.title,
        source: article.source.name,
        publishDate: new Date(article.publishedAt),
        url: article.url,
        summary: article.description || article.title,
        sentimentScore: 0, // Will be calculated later
        relatedAssets: [], // Will be extracted later
        content: article.content,
        imageUrl: article.urlToImage
      }))

      return {
        articles,
        totalResults: response.data.totalResults,
        hasMore: page * pageSize < response.data.totalResults
      }
    } catch (error) {
      console.error('NewsAPI error:', error)
      throw new Error('Failed to fetch news')
    }
  }
}

// CoinMarketCap News API (alternative)
class CoinMarketCapClient {
  private apiKey: string
  private baseUrl = 'https://pro-api.coinmarketcap.com/v1'

  constructor(apiKey: string) {
    this.apiKey = apiKey
  }

  async getCryptoNews(
    page = 1,
    limit = 20
  ): Promise<NewsApiResponse> {
    try {
      const response = await axios.get(`${this.baseUrl}/content/posts/top`, {
        headers: {
          'X-CMC_PRO_API_KEY': this.apiKey
        },
        params: {
          page,
          size: limit
        }
      })

      const articles: NewsArticle[] = response.data.data.map((post: any) => ({
        articleId: post.id.toString(),
        title: post.title,
        source: 'CoinMarketCap',
        publishDate: new Date(post.createdAt),
        url: post.url || `https://coinmarketcap.com/community/articles/${post.id}`,
        summary: post.content?.substring(0, 200) || post.title,
        sentimentScore: 0,
        relatedAssets: post.tags?.filter((tag: any) => tag.type === 'cryptocurrency').map((tag: any) => tag.slug.toUpperCase()) || [],
        content: post.content,
        imageUrl: post.cover
      }))

      return {
        articles,
        totalResults: response.data.totalCount || articles.length,
        hasMore: page * limit < (response.data.totalCount || articles.length)
      }
    } catch (error) {
      console.error('CoinMarketCap API error:', error)
      throw new Error('Failed to fetch news from CoinMarketCap')
    }
  }
}

// CryptoCompare News API
class CryptoCompareClient {
  private baseUrl = 'https://min-api.cryptocompare.com/data/v2'

  async getCryptoNews(
    categories = 'Blockchain,Cryptocurrency',
    page = 1,
    limit = 20
  ): Promise<NewsApiResponse> {
    try {
      const response = await axios.get(`${this.baseUrl}/news/`, {
        params: {
          categories,
          page,
          limit,
          lang: 'EN'
        }
      })

      const articles: NewsArticle[] = response.data.Data.map((article: any) => ({
        articleId: article.id.toString(),
        title: article.title,
        source: article.source_info?.name || article.source,
        publishDate: new Date(article.published_on * 1000),
        url: article.url,
        summary: article.body?.substring(0, 200) || article.title,
        sentimentScore: 0,
        relatedAssets: article.tags?.split('|').filter((tag: string) => tag.length > 0) || [],
        content: article.body,
        imageUrl: article.imageurl
      }))

      return {
        articles,
        totalResults: response.data.Data.length,
        hasMore: articles.length === limit
      }
    } catch (error) {
      console.error('CryptoCompare API error:', error)
      throw new Error('Failed to fetch news from CryptoCompare')
    }
  }
}

// Main news service that combines multiple sources
export class NewsService {
  private clients: Array<{ client: any; priority: number }> = []

  constructor() {
    // Initialize clients based on available API keys
    const newsApiKey = process.env.NEXT_PUBLIC_NEWSAPI_KEY
    const cmcApiKey = process.env.NEXT_PUBLIC_CMC_API_KEY

    if (newsApiKey) {
      this.clients.push({
        client: new NewsAPIClient(newsApiKey),
        priority: 1
      })
    }

    if (cmcApiKey) {
      this.clients.push({
        client: new CoinMarketCapClient(cmcApiKey),
        priority: 2
      })
    }

    // CryptoCompare doesn't require API key
    this.clients.push({
      client: new CryptoCompareClient(),
      priority: 3
    })

    // Sort by priority
    this.clients.sort((a, b) => a.priority - b.priority)
  }

  async getCryptoNews(
    query?: string,
    page = 1,
    limit = 20
  ): Promise<ApiResponse<NewsApiResponse>> {
    for (const { client } of this.clients) {
      try {
        const result = await client.getCryptoNews(query, page, limit)
        return {
          success: true,
          data: result
        }
      } catch (error) {
        console.warn('News client failed:', error)
        continue
      }
    }

    return {
      success: false,
      error: 'All news sources failed'
    }
  }

  async getPersonalizedNews(
    watchlist: string[],
    page = 1,
    limit = 20
  ): Promise<ApiResponse<NewsApiResponse>> {
    // Create query from watchlist
    const query = watchlist.length > 0
      ? `${watchlist.join(' OR ')} cryptocurrency OR crypto`
      : 'cryptocurrency OR crypto OR blockchain'

    return this.getCryptoNews(query, page, limit)
  }
}

// Export singleton instance
export const newsService = new NewsService()

