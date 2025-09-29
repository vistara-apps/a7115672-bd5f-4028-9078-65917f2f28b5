'use client'

import { NewsArticle } from '@/lib/types'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { formatRelativeTime, getSentimentColor } from '@/lib/utils'
import { ExternalLink, Star, X, TrendingUp, TrendingDown, Minus } from 'lucide-react'
import { useState } from 'react'

interface ArticleCardProps {
  article: NewsArticle
}

export function ArticleCard({ article }: ArticleCardProps) {
  const [isExpanded, setIsExpanded] = useState(false)
  const [isStarred, setIsStarred] = useState(false)

  const getSentimentIcon = (score: number) => {
    if (score > 0.1) return <TrendingUp className="h-4 w-4 text-green-500" />
    if (score < -0.1) return <TrendingDown className="h-4 w-4 text-red-500" />
    return <Minus className="h-4 w-4 text-gray-500" />
  }

  const getSentimentLabel = (score: number) => {
    if (score > 0.1) return 'Bullish'
    if (score < -0.1) return 'Bearish'
    return 'Neutral'
  }

  return (
    <div className="bg-card rounded-lg border border-border overflow-hidden">
      {/* Header */}
      <div className="p-4">
        <div className="flex items-start justify-between mb-2">
          <div className="flex-1">
            <h3 className="font-semibold text-lg leading-tight mb-1">
              {article.title}
            </h3>
            <div className="flex items-center space-x-2 text-sm text-muted-foreground">
              <span>{article.source}</span>
              <span>•</span>
              <span>{formatRelativeTime(article.publishDate)}</span>
            </div>
          </div>
          <div className="flex items-center space-x-1 ml-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsStarred(!isStarred)}
              className="h-8 w-8 p-0"
            >
              <Star className={`h-4 w-4 ${isStarred ? 'fill-accent text-accent' : ''}`} />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              className="h-8 w-8 p-0"
              asChild
            >
              <a href={article.url} target="_blank" rel="noopener noreferrer">
                <ExternalLink className="h-4 w-4" />
              </a>
            </Button>
          </div>
        </div>

        {/* Sentiment and Assets */}
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center space-x-2">
            {getSentimentIcon(article.sentimentScore)}
            <span className={`text-sm font-medium ${getSentimentColor(article.sentimentScore)}`}>
              {getSentimentLabel(article.sentimentScore)}
            </span>
          </div>
          <div className="flex flex-wrap gap-1">
            {article.relatedAssets.slice(0, 3).map((asset) => (
              <Badge key={asset} variant="secondary" className="text-xs">
                {asset}
              </Badge>
            ))}
            {article.relatedAssets.length > 3 && (
              <Badge variant="secondary" className="text-xs">
                +{article.relatedAssets.length - 3}
              </Badge>
            )}
          </div>
        </div>

        {/* Summary */}
        <p className="text-muted-foreground text-sm leading-relaxed mb-3">
          {isExpanded ? article.summary : article.summary.substring(0, 120) + '...'}
        </p>

        {/* Actions */}
        <div className="flex items-center justify-between">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsExpanded(!isExpanded)}
            className="text-accent hover:text-accent/80"
          >
            {isExpanded ? 'Show Less' : 'Read More'}
          </Button>

          <div className="flex items-center space-x-2">
            <Button variant="outline" size="sm">
              Listen
            </Button>
            <Button variant="outline" size="sm">
              Explain
            </Button>
          </div>
        </div>
      </div>

      {/* Image */}
      {article.imageUrl && (
        <div className="border-t border-border">
          <img
            src={article.imageUrl}
            alt={article.title}
            className="w-full h-48 object-cover"
            onError={(e) => {
              e.currentTarget.style.display = 'none'
            }}
          />
        </div>
      )}
    </div>
  )
}

