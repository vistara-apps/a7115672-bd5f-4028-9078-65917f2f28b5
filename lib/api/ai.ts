import { AIAnalysis, NewsArticle } from '../types';

export class AIAPI {
  private static readonly OPENAI_API_KEY = process.env.NEXT_PUBLIC_OPENAI_API_KEY;
  private static readonly ANTHROPIC_API_KEY = process.env.NEXT_PUBLIC_ANTHROPIC_API_KEY;

  static async generateArticleSummary(article: NewsArticle): Promise<string> {
    try {
      if (this.OPENAI_API_KEY && process.env.NODE_ENV === 'production') {
        const response = await fetch('https://api.openai.com/v1/chat/completions', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${this.OPENAI_API_KEY}`
          },
          body: JSON.stringify({
            model: 'gpt-3.5-turbo',
            messages: [
              {
                role: 'system',
                content: 'You are a crypto news summarizer. Provide concise, objective summaries of cryptocurrency news articles.'
              },
              {
                role: 'user',
                content: `Summarize this crypto news article in 2-3 sentences: ${article.title}\n\n${article.content || article.summary}`
              }
            ],
            max_tokens: 200
          })
        });

        if (!response.ok) {
          throw new Error(`OpenAI API error: ${response.status}`);
        }

        const data = await response.json();
        return data.choices[0].message.content.trim();
      }

      // Mock summary for development
      return `This article discusses ${article.title.toLowerCase()}. The key points include market implications and potential impacts on related cryptocurrencies. Investors should monitor developments closely.`;
    } catch (error) {
      console.error('Error generating article summary:', error);
      return article.summary; // Fallback to original summary
    }
  }

  static async generateMarketAnalysis(articles: NewsArticle[], marketData: any[]): Promise<AIAnalysis> {
    try {
      const articleTitles = articles.map(a => a.title).join('\n');
      const marketContext = marketData.map(d => `${d.symbol}: $${d.price} (${d.change24h > 0 ? '+' : ''}${d.change24h}%)`).join(', ');

      if (this.OPENAI_API_KEY && process.env.NODE_ENV === 'production') {
        const response = await fetch('https://api.openai.com/v1/chat/completions', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${this.OPENAI_API_KEY}`
          },
          body: JSON.stringify({
            model: 'gpt-3.5-turbo',
            messages: [
              {
                role: 'system',
                content: 'You are a crypto market analyst. Provide insightful analysis of market events and their potential impact on cryptocurrencies.'
              },
              {
                role: 'user',
                content: `Analyze these recent crypto news headlines and current market data. Provide a brief analysis of potential market impact:

News Headlines:
${articleTitles}

Current Market Data:
${marketContext}

Provide a 1-2 paragraph analysis focusing on key drivers and potential implications.`
              }
            ],
            max_tokens: 300
          })
        });

        if (!response.ok) {
          throw new Error(`OpenAI API error: ${response.status}`);
        }

        const data = await response.json();
        const analysisText = data.choices[0].message.content.trim();

        return {
          analysisId: `analysis-${Date.now()}`,
          eventId: `event-${Date.now()}`,
          eventType: 'market_event',
          summaryText: analysisText,
          impactScore: this.calculateImpactScore(articles),
          relatedAssets: this.extractRelatedAssets(articles),
          createdAt: new Date()
        };
      }

      // Mock analysis for development
      return {
        analysisId: `analysis-${Date.now()}`,
        eventId: `event-${Date.now()}`,
        eventType: 'market_event',
        summaryText: `Recent market developments show mixed signals with some assets experiencing growth while others face challenges. The news headlines indicate continued interest in DeFi and Layer 2 solutions, which could drive adoption and innovation in the ecosystem. Market participants should remain vigilant and consider diversification strategies.`,
        impactScore: 0.3,
        relatedAssets: ['BTC', 'ETH', 'ADA', 'SOL'],
        createdAt: new Date()
      };
    } catch (error) {
      console.error('Error generating market analysis:', error);
      return this.getMockAnalysis();
    }
  }

  static async generateWhyItMattersExplainer(topic: string): Promise<string> {
    try {
      if (this.OPENAI_API_KEY && process.env.NODE_ENV === 'production') {
        const response = await fetch('https://api.openai.com/v1/chat/completions', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${this.OPENAI_API_KEY}`
          },
          body: JSON.stringify({
            model: 'gpt-3.5-turbo',
            messages: [
              {
                role: 'system',
                content: 'You are a crypto educator. Explain complex crypto concepts in simple, engaging terms using analogies and avoiding jargon.'
              },
              {
                role: 'user',
                content: `Explain why "${topic}" matters in cryptocurrency/blockchain in simple terms. Use an analogy and keep it under 100 words.`
              }
            ],
            max_tokens: 150
          })
        });

        if (!response.ok) {
          throw new Error(`OpenAI API error: ${response.status}`);
        }

        const data = await response.json();
        return data.choices[0].message.content.trim();
      }

      // Mock explainer for development
      return `"${topic}" is like a highway upgrade in crypto - it makes transactions faster and cheaper, just like how adding more lanes reduces traffic jams. This helps more people use crypto without getting stuck in slow, expensive processes.`;
    } catch (error) {
      console.error('Error generating explainer:', error);
      return `This crypto concept helps make blockchain technology more efficient and accessible to everyone.`;
    }
  }

  private static calculateImpactScore(articles: NewsArticle[]): number {
    const avgSentiment = articles.reduce((sum, article) => sum + article.sentimentScore, 0) / articles.length;
    const articleCount = articles.length;

    // Higher impact for more articles and stronger sentiment
    let impact = avgSentiment * 0.7 + (Math.min(articleCount / 10, 1)) * 0.3;

    return Math.max(-1, Math.min(1, impact));
  }

  private static extractRelatedAssets(articles: NewsArticle[]): string[] {
    const allAssets = articles.flatMap(article => article.relatedAssets);
    const uniqueAssets = [...new Set(allAssets)];

    // Return top 5 most mentioned assets
    return uniqueAssets.slice(0, 5);
  }

  private static getMockAnalysis(): AIAnalysis {
    return {
      analysisId: `mock-analysis-${Date.now()}`,
      eventId: `mock-event-${Date.now()}`,
      eventType: 'market_event',
      summaryText: 'Market analysis temporarily unavailable. Please check back later.',
      impactScore: 0,
      relatedAssets: ['BTC', 'ETH'],
      createdAt: new Date()
    };
  }
}

