'use client';

import { useState } from 'react';
import { ArticleCardProps } from '../../lib/types';

export function ArticleCard({ article, onReadMore, onStar, isStarred }: ArticleCardProps) {
  const [starred, setStarred] = useState(isStarred || false);

  const handleStar = () => {
    setStarred(!starred);
    onStar?.(article);
  };

  const getSentimentColor = (score: number) => {
    if (score > 0.3) return 'text-green-400';
    if (score < -0.3) return 'text-red-400';
    return 'text-yellow-400';
  };

  const getSentimentLabel = (score: number) => {
    if (score > 0.3) return 'Bullish';
    if (score < -0.3) return 'Bearish';
    return 'Neutral';
  };

  return (
    <div className="bg-surface rounded-lg border border-border p-6 hover:shadow-lg transition-shadow duration-200">
      {/* Header */}
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1">
          <div className="flex items-center space-x-2 mb-2">
            <span className="text-xs font-medium text-text-secondary bg-bg px-2 py-1 rounded">
              {article.source}
            </span>
            <span className={`text-xs font-medium ${getSentimentColor(article.sentimentScore)}`}>
              {getSentimentLabel(article.sentimentScore)}
            </span>
          </div>
          <h3 className="text-lg font-semibold text-text-primary leading-tight mb-2">
            {article.title}
          </h3>
        </div>
        {onStar && (
          <button
            onClick={handleStar}
            className={`p-2 rounded-full transition-colors ${
              starred ? 'text-yellow-400 hover:text-yellow-300' : 'text-text-secondary hover:text-text-primary'
            }`}
          >
            {starred ? '⭐' : '☆'}
          </button>
        )}
      </div>

      {/* Summary */}
      <p className="text-text-secondary text-sm leading-relaxed mb-4 line-clamp-3">
        {article.summary}
      </p>

      {/* Related Assets */}
      {article.relatedAssets.length > 0 && (
        <div className="flex flex-wrap gap-1 mb-4">
          {article.relatedAssets.map((asset) => (
            <span
              key={asset}
              className="text-xs font-medium text-accent bg-accent/10 px-2 py-1 rounded"
            >
              {asset}
            </span>
          ))}
        </div>
      )}

      {/* Footer */}
      <div className="flex items-center justify-between">
        <span className="text-xs text-text-secondary">
          {article.publishDate.toLocaleDateString()} • {article.publishDate.toLocaleTimeString()}
        </span>
        {onReadMore && (
          <button
            onClick={() => onReadMore(article)}
            className="text-sm font-medium text-accent hover:text-accent/80 transition-colors"
          >
            Read More →
          </button>
        )}
      </div>
    </div>
  );
}

