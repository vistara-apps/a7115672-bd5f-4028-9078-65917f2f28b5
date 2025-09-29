'use client'

import { useNewsStore } from '@/lib/stores/newsStore'
import { ArticleCard } from '@/components/ArticleCard'
import { Button } from '@/components/ui/Button'
import { RefreshCw, TrendingUp } from 'lucide-react'
import { useState } from 'react'

export function DigestView() {
  const { articles, isLoading, currentDigest } = useNewsStore()
  const [refreshing, setRefreshing] = useState(false)

  const handleRefresh = async () => {
    setRefreshing(true)
    // TODO: Implement refresh logic
    setTimeout(() => setRefreshing(false), 2000)
  }

  if (isLoading && articles.length === 0) {
    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold">Your Crypto Digest</h2>
          <Button variant="outline" size="sm" disabled>
            <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
            Loading...
          </Button>
        </div>
        <div className="space-y-4">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="bg-card rounded-lg p-4 animate-pulse">
              <div className="h-4 bg-muted rounded w-3/4 mb-2"></div>
              <div className="h-3 bg-muted rounded w-1/2"></div>
            </div>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Your Crypto Digest</h2>
          <p className="text-muted-foreground text-sm">
            Personalized news and insights for your watchlist
          </p>
        </div>
        <Button
          variant="outline"
          size="sm"
          onClick={handleRefresh}
          disabled={refreshing}
        >
          <RefreshCw className={`h-4 w-4 mr-2 ${refreshing ? 'animate-spin' : ''}`} />
          Refresh
        </Button>
      </div>

      {/* Digest Summary */}
      {currentDigest && (
        <div className="bg-card rounded-lg p-4 border border-border">
          <div className="flex items-center space-x-2 mb-2">
            <TrendingUp className="h-5 w-5 text-accent" />
            <h3 className="font-semibold">Today's Summary</h3>
          </div>
          <p className="text-sm text-muted-foreground">
            {articles.length} articles analyzed • {currentDigest.analyses?.length || 0} AI insights
          </p>
        </div>
      )}

      {/* Articles */}
      <div className="space-y-4">
        {articles.length === 0 ? (
          <div className="text-center py-12">
            <TrendingUp className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">No articles yet</h3>
            <p className="text-muted-foreground">
              Add some cryptocurrencies to your watchlist to get personalized news.
            </p>
          </div>
        ) : (
          articles.map((article) => (
            <ArticleCard key={article.articleId} article={article} />
          ))
        )}
      </div>

      {/* Load More */}
      {articles.length > 0 && (
        <div className="text-center">
          <Button variant="outline" className="w-full">
            Load More Articles
          </Button>
        </div>
      )}
    </div>
  )
}

