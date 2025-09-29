import { NewsArticle, NewsAPIResponse } from '../types';

// Mock news data for development - replace with real API calls
const MOCK_NEWS: NewsArticle[] = [
  {
    articleId: '1',
    title: 'Bitcoin ETF Approval Expected Soon',
    source: 'CoinDesk',
    publishDate: new Date('2024-01-15T10:00:00Z'),
    url: 'https://coindesk.com/bitcoin-etf-approval',
    summary: 'Major financial institutions are preparing for potential Bitcoin ETF approval as regulatory discussions intensify.',
    sentimentScore: 0.8,
    relatedAssets: ['BTC', 'ETH'],
    content: 'Full article content here...'
  },
  {
    articleId: '2',
    title: 'Ethereum Layer 2 Solutions See Massive Adoption',
    source: 'CryptoSlate',
    publishDate: new Date('2024-01-15T08:30:00Z'),
    url: 'https://cryptoslate.com/ethereum-l2-adoption',
    summary: 'Layer 2 scaling solutions on Ethereum have seen unprecedented growth in daily active users.',
    sentimentScore: 0.9,
    relatedAssets: ['ETH', 'OP', 'ARB'],
    content: 'Full article content here...'
  },
  {
    articleId: '3',
    title: 'DeFi Protocol Announces Major Upgrade',
    source: 'Decrypt',
    publishDate: new Date('2024-01-14T16:45:00Z'),
    url: 'https://decrypt.co/defi-protocol-upgrade',
    summary: 'Leading DeFi protocol announces comprehensive upgrade including improved yields and enhanced security.',
    sentimentScore: 0.7,
    relatedAssets: ['UNI', 'AAVE'],
    content: 'Full article content here...'
  }
];

export class NewsAPI {
  private static readonly NEWS_API_KEY = process.env.NEXT_PUBLIC_NEWS_API_KEY;
  private static readonly CRYPTO_NEWS_API_URL = 'https://newsapi.org/v2/everything';

  static async fetchCryptoNews(query: string = 'cryptocurrency OR bitcoin OR ethereum'): Promise<NewsArticle[]> {
    try {
      // In production, use real API
      if (this.NEWS_API_KEY && process.env.NODE_ENV === 'production') {
        const response = await fetch(
          `${this.CRYPTO_NEWS_API_URL}?q=${encodeURIComponent(query)}&apiKey=${this.NEWS_API_KEY}&sortBy=publishedAt&language=en`
        );

        if (!response.ok) {
          throw new Error(`News API error: ${response.status}`);
        }

        const data: NewsAPIResponse = await response.json();

        return data.articles.map(article => ({
          articleId: article.articleId || article.url,
          title: article.title,
          source: article.source,
          publishDate: new Date(article.publishDate),
          url: article.url,
          summary: article.summary || article.title,
          sentimentScore: this.analyzeSentiment(article.title + ' ' + (article.summary || '')),
          relatedAssets: this.extractCryptoAssets(article.title + ' ' + (article.summary || ''))
        }));
      }

      // Return mock data for development
      return MOCK_NEWS;
    } catch (error) {
      console.error('Error fetching crypto news:', error);
      return MOCK_NEWS; // Fallback to mock data
    }
  }

  static async getNewsByAssets(assets: string[]): Promise<NewsArticle[]> {
    const query = assets.join(' OR ');
    return this.fetchCryptoNews(`cryptocurrency AND (${query})`);
  }

  private static analyzeSentiment(text: string): number {
    // Simple sentiment analysis - in production, use a proper NLP service
    const positiveWords = ['bullish', 'surge', 'rally', 'adoption', 'upgrade', 'growth', 'breakthrough'];
    const negativeWords = ['crash', 'dump', 'bearish', 'decline', 'hack', 'scam', 'ban'];

    const lowerText = text.toLowerCase();
    let score = 0;

    positiveWords.forEach(word => {
      if (lowerText.includes(word)) score += 0.2;
    });

    negativeWords.forEach(word => {
      if (lowerText.includes(word)) score -= 0.2;
    });

    return Math.max(-1, Math.min(1, score));
  }

  private static extractCryptoAssets(text: string): string[] {
    const cryptoMap: { [key: string]: string } = {
      'bitcoin': 'BTC',
      'btc': 'BTC',
      'ethereum': 'ETH',
      'eth': 'ETH',
      'uniswap': 'UNI',
      'aave': 'AAVE',
      'chainlink': 'LINK',
      'polygon': 'MATIC',
      'solana': 'SOL',
      'cardano': 'ADA',
      'polkadot': 'DOT',
      'avalanche': 'AVAX',
      'optimism': 'OP',
      'arbitrum': 'ARB'
    };

    const foundAssets: string[] = [];
    const lowerText = text.toLowerCase();

    Object.entries(cryptoMap).forEach(([keyword, symbol]) => {
      if (lowerText.includes(keyword) && !foundAssets.includes(symbol)) {
        foundAssets.push(symbol);
      }
    });

    return foundAssets;
  }
}

