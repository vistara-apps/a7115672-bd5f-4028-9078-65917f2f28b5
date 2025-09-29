import OpenAI from 'openai'
import type { AIAnalysis, AIAnalysisRequest, ApiResponse, NewsArticle } from '@/lib/types'

// OpenAI client
class OpenAIClient {
  private client: OpenAI

  constructor(apiKey: string) {
    this.client = new OpenAI({
      apiKey,
      dangerouslyAllowBrowser: true // Note: In production, this should be server-side only
    })
  }

  async generateSummary(text: string, maxLength = 150): Promise<string> {
    try {
      const response = await this.client.chat.completions.create({
        model: 'gpt-3.5-turbo',
        messages: [
          {
            role: 'system',
            content: `You are a cryptocurrency news summarizer. Create concise, informative summaries of crypto news articles. Keep summaries under ${maxLength} characters. Focus on key facts, implications, and market impact.`
          },
          {
            role: 'user',
            content: `Summarize this crypto news article: ${text}`
          }
        ],
        max_tokens: 200,
        temperature: 0.3
      })

      return response.choices[0]?.message?.content?.trim() || 'Summary unavailable'
    } catch (error) {
      console.error('OpenAI summary error:', error)
      throw new Error('Failed to generate summary')
    }
  }

  async analyzeMarketEvent(request: AIAnalysisRequest): Promise<AIAnalysis> {
    try {
      const prompt = `
Analyze this market event and provide insights:

Event Type: ${request.eventType}
Event Description: ${request.eventDescription}
Related Assets: ${request.relatedAssets.join(', ')}
${request.userContext ? `User Context: ${request.userContext}` : ''}

Provide:
1. A brief summary (2-3 sentences)
2. Impact assessment (-1 to 1 scale, where -1 is very negative, 0 is neutral, 1 is very positive)
3. Key implications for the mentioned assets
4. Recommended actions for investors

Format as JSON with keys: summary, impactScore, implications, recommendations
`

      const response = await this.client.chat.completions.create({
        model: 'gpt-4',
        messages: [
          {
            role: 'system',
            content: 'You are an expert cryptocurrency market analyst. Provide objective, data-driven analysis of market events and their potential impact on crypto assets. Always respond with valid JSON.'
          },
          {
            role: 'user',
            content: prompt
          }
        ],
        max_tokens: 1000,
        temperature: 0.2,
        response_format: { type: 'json_object' }
      })

      const content = response.choices[0]?.message?.content
      if (!content) throw new Error('No response from AI')

      const analysis = JSON.parse(content)

      return {
        analysisId: `analysis_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
        eventId: `event_${Date.now()}`,
        eventType: request.eventType as any,
        summaryText: analysis.summary,
        impactScore: Math.max(-1, Math.min(1, analysis.impactScore)),
        relatedAssets: request.relatedAssets,
        createdAt: new Date()
      }
    } catch (error) {
      console.error('OpenAI analysis error:', error)
      throw new Error('Failed to generate market analysis')
    }
  }

  async explainConcept(concept: string, audience = 'intermediate'): Promise<string> {
    try {
      const response = await this.client.chat.completions.create({
        model: 'gpt-3.5-turbo',
        messages: [
          {
            role: 'system',
            content: `You are a cryptocurrency educator. Explain complex crypto concepts in simple, engaging language suitable for ${audience} investors. Use analogies and avoid jargon where possible. Keep explanations concise but comprehensive.`
          },
          {
            role: 'user',
            content: `Explain this crypto concept: ${concept}`
          }
        ],
        max_tokens: 500,
        temperature: 0.7
      })

      return response.choices[0]?.message?.content?.trim() || 'Explanation unavailable'
    } catch (error) {
      console.error('OpenAI explanation error:', error)
      throw new Error('Failed to generate explanation')
    }
  }

  async generateAudioScript(text: string): Promise<string> {
    try {
      const response = await this.client.chat.completions.create({
        model: 'gpt-3.5-turbo',
        messages: [
          {
            role: 'system',
            content: 'Convert this text into a natural, conversational script suitable for text-to-speech. Make it engaging and easy to follow. Keep it concise.'
          },
          {
            role: 'user',
            content: `Convert to audio script: ${text}`
          }
        ],
        max_tokens: 300,
        temperature: 0.5
      })

      return response.choices[0]?.message?.content?.trim() || text
    } catch (error) {
      console.error('OpenAI audio script error:', error)
      return text // Fallback to original text
    }
  }
}

// Anthropic Claude client (alternative)
class AnthropicClient {
  private apiKey: string
  private baseUrl = 'https://api.anthropic.com/v1'

  constructor(apiKey: string) {
    this.apiKey = apiKey
  }

  async generateSummary(text: string, maxLength = 150): Promise<string> {
    try {
      const response = await fetch(`${this.baseUrl}/messages`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-api-key': this.apiKey,
          'anthropic-version': '2023-06-01'
        },
        body: JSON.stringify({
          model: 'claude-3-haiku-20240307',
          max_tokens: 200,
          system: `You are a cryptocurrency news summarizer. Create concise, informative summaries under ${maxLength} characters.`,
          messages: [
            {
              role: 'user',
              content: `Summarize this crypto news article: ${text}`
            }
          ]
        })
      })

      const data = await response.json()
      return data.content[0]?.text?.trim() || 'Summary unavailable'
    } catch (error) {
      console.error('Anthropic summary error:', error)
      throw new Error('Failed to generate summary')
    }
  }

  async analyzeMarketEvent(request: AIAnalysisRequest): Promise<AIAnalysis> {
    try {
      const prompt = `
Analyze this market event and provide insights:

Event Type: ${request.eventType}
Event Description: ${request.eventDescription}
Related Assets: ${request.relatedAssets.join(', ')}

Provide analysis in this JSON format:
{
  "summary": "brief summary",
  "impactScore": -1 to 1,
  "implications": "key implications",
  "recommendations": "recommended actions"
}
`

      const response = await fetch(`${this.baseUrl}/messages`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-api-key': this.apiKey,
          'anthropic-version': '2023-06-01'
        },
        body: JSON.stringify({
          model: 'claude-3-sonnet-20240229',
          max_tokens: 1000,
          system: 'You are an expert cryptocurrency market analyst. Provide objective analysis in valid JSON format.',
          messages: [
            {
              role: 'user',
              content: prompt
            }
          ]
        })
      })

      const data = await response.json()
      const analysis = JSON.parse(data.content[0]?.text || '{}')

      return {
        analysisId: `analysis_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
        eventId: `event_${Date.now()}`,
        eventType: request.eventType as any,
        summaryText: analysis.summary,
        impactScore: Math.max(-1, Math.min(1, analysis.impactScore)),
        relatedAssets: request.relatedAssets,
        createdAt: new Date()
      }
    } catch (error) {
      console.error('Anthropic analysis error:', error)
      throw new Error('Failed to generate market analysis')
    }
  }
}

// Main AI service
export class AIService {
  private clients: Array<{ client: any; priority: number }> = []

  constructor() {
    const openaiKey = process.env.NEXT_PUBLIC_OPENAI_API_KEY
    const anthropicKey = process.env.NEXT_PUBLIC_ANTHROPIC_API_KEY

    if (openaiKey) {
      this.clients.push({
        client: new OpenAIClient(openaiKey),
        priority: 1
      })
    }

    if (anthropicKey) {
      this.clients.push({
        client: new AnthropicClient(anthropicKey),
        priority: 2
      })
    }
  }

  async generateSummary(text: string, maxLength = 150): Promise<ApiResponse<string>> {
    for (const { client } of this.clients) {
      try {
        const summary = await client.generateSummary(text, maxLength)
        return { success: true, data: summary }
      } catch (error) {
        console.warn('AI client failed for summary:', error)
        continue
      }
    }

    return {
      success: false,
      error: 'All AI services failed to generate summary'
    }
  }

  async analyzeMarketEvent(request: AIAnalysisRequest): Promise<ApiResponse<AIAnalysis>> {
    for (const { client } of this.clients) {
      try {
        const analysis = await client.analyzeMarketEvent(request)
        return { success: true, data: analysis }
      } catch (error) {
        console.warn('AI client failed for analysis:', error)
        continue
      }
    }

    return {
      success: false,
      error: 'All AI services failed to generate analysis'
    }
  }

  async explainConcept(concept: string, audience = 'intermediate'): Promise<ApiResponse<string>> {
    for (const { client } of this.clients) {
      try {
        const explanation = await client.explainConcept(concept, audience)
        return { success: true, data: explanation }
      } catch (error) {
        console.warn('AI client failed for explanation:', error)
        continue
      }
    }

    return {
      success: false,
      error: 'All AI services failed to generate explanation'
    }
  }

  async processArticles(articles: NewsArticle[]): Promise<NewsArticle[]> {
    const processedArticles = await Promise.all(
      articles.map(async (article) => {
        try {
          // Generate better summary if needed
          if (article.summary.length < 50) {
            const summaryResponse = await this.generateSummary(article.content || article.title)
            if (summaryResponse.success) {
              article.summary = summaryResponse.data!
            }
          }

          // Calculate sentiment
          article.sentimentScore = this.calculateSentiment(article.title + ' ' + article.summary)

          // Extract related assets
          article.relatedAssets = this.extractAssets(article.title + ' ' + article.summary)

          return article
        } catch (error) {
          console.warn('Failed to process article:', article.articleId, error)
          return article
        }
      })
    )

    return processedArticles
  }

  private calculateSentiment(text: string): number {
    // Simple sentiment analysis - in production, use a proper NLP library
    const positiveWords = ['bullish', 'moon', 'pump', 'surge', 'rally', 'breakthrough', 'adoption', 'partnership', 'upgrade', 'launch']
    const negativeWords = ['bearish', 'dump', 'crash', 'decline', 'fall', 'hack', 'scam', 'ban', 'regulation', 'sell-off']

    const lowerText = text.toLowerCase()
    let score = 0

    positiveWords.forEach(word => {
      const count = (lowerText.match(new RegExp(word, 'g')) || []).length
      score += count * 0.1
    })

    negativeWords.forEach(word => {
      const count = (lowerText.match(new RegExp(word, 'g')) || []).length
      score -= count * 0.1
    })

    return Math.max(-1, Math.min(1, score))
  }

  private extractAssets(text: string): string[] {
    const assets: string[] = []
    const upperText = text.toUpperCase()

    const commonAssets = [
      'BTC', 'BITCOIN', 'ETH', 'ETHEREUM', 'BNB', 'BINANCE', 'ADA', 'CARDANO',
      'SOL', 'SOLANA', 'DOT', 'POLKADOT', 'DOGE', 'DOGECOIN', 'AVAX', 'AVALANCHE',
      'LTC', 'LITECOIN', 'LINK', 'CHAINLINK', 'UNI', 'UNISWAP', 'AAVE', 'SUSHI',
      'COMP', 'COMPOUND', 'MKR', 'MAKER', 'YFI', 'YEARN', 'BAL', 'BALANCER'
    ]

    commonAssets.forEach(asset => {
      if (upperText.includes(asset)) {
        assets.push(asset)
      }
    })

    return [...new Set(assets)]
  }
}

// Export singleton instance
export const aiService = new AIService()

