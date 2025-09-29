'use client';

import { useState } from 'react';
import { DigestCardProps, AIAnalysis } from '../../lib/types';

export function DigestCard({ digest, onViewDigest }: DigestCardProps) {
  const [expandedAnalysis, setExpandedAnalysis] = useState<string | null>(null);

  const toggleAnalysis = (analysisId: string) => {
    setExpandedAnalysis(expandedAnalysis === analysisId ? null : analysisId);
  };

  const getImpactColor = (score: number) => {
    if (score > 0.3) return 'text-green-400';
    if (score < -0.3) return 'text-red-400';
    return 'text-yellow-400';
  };

  const getImpactLabel = (score: number) => {
    if (score > 0.3) return 'Positive Impact';
    if (score < -0.3) return 'Negative Impact';
    return 'Neutral Impact';
  };

  return (
    <div className="bg-surface rounded-lg border border-border overflow-hidden">
      {/* Header */}
      <div className="p-6 border-b border-border">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-xl font-bold text-text-primary">{digest.title}</h3>
          <span className="text-sm text-text-secondary">
            {digest.generatedAt.toLocaleDateString()} at {digest.generatedAt.toLocaleTimeString()}
          </span>
        </div>
        <p className="text-text-secondary">
          {digest.articles.length} articles analyzed • {digest.aiAnalyses.length} AI insights
        </p>
      </div>

      {/* AI Analyses */}
      <div className="divide-y divide-border">
        {digest.aiAnalyses.map((analysis: AIAnalysis) => (
          <div key={analysis.analysisId} className="p-6">
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <div className="flex items-center space-x-2 mb-2">
                  <span className="text-sm font-medium text-accent">AI Analysis</span>
                  <span className={`text-sm font-medium ${getImpactColor(analysis.impactScore)}`}>
                    {getImpactLabel(analysis.impactScore)}
                  </span>
                  <span className="text-xs text-text-secondary bg-bg px-2 py-1 rounded">
                    {analysis.eventType.replace('_', ' ').toUpperCase()}
                  </span>
                </div>
                <div className="flex flex-wrap gap-1 mb-3">
                  {analysis.relatedAssets.map((asset) => (
                    <span
                      key={asset}
                      className="text-xs font-medium text-primary bg-primary/10 px-2 py-1 rounded"
                    >
                      {asset}
                    </span>
                  ))}
                </div>
              </div>
              <button
                onClick={() => toggleAnalysis(analysis.analysisId)}
                className="text-text-secondary hover:text-text-primary transition-colors"
              >
                {expandedAnalysis === analysis.analysisId ? '▼' : '▶'}
              </button>
            </div>

            {expandedAnalysis === analysis.analysisId && (
              <div className="mt-4 p-4 bg-bg rounded-lg border border-border">
                <p className="text-text-primary leading-relaxed">
                  {analysis.summaryText}
                </p>
                {analysis.audioUrl && (
                  <div className="mt-4">
                    <audio controls className="w-full">
                      <source src={analysis.audioUrl} type="audio/mpeg" />
                      Your browser does not support the audio element.
                    </audio>
                  </div>
                )}
                {analysis.videoUrl && (
                  <div className="mt-4">
                    <video controls className="w-full max-w-md rounded">
                      <source src={analysis.videoUrl} type="video/mp4" />
                      Your browser does not support the video element.
                    </video>
                  </div>
                )}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Articles Preview */}
      <div className="p-6 border-t border-border">
        <h4 className="text-lg font-semibold text-text-primary mb-4">Featured Articles</h4>
        <div className="space-y-3">
          {digest.articles.slice(0, 5).map((article) => (
            <div key={article.articleId} className="flex items-start space-x-3 p-3 bg-bg rounded-lg border border-border">
              <div className="flex-1">
                <h5 className="text-sm font-medium text-text-primary leading-tight mb-1">
                  {article.title}
                </h5>
                <div className="flex items-center space-x-2 text-xs text-text-secondary">
                  <span>{article.source}</span>
                  <span>•</span>
                  <span>{article.publishDate.toLocaleDateString()}</span>
                </div>
              </div>
              <button
                onClick={() => window.open(article.url, '_blank')}
                className="text-accent hover:text-accent/80 transition-colors text-sm"
              >
                →
              </button>
            </div>
          ))}
        </div>

        {digest.articles.length > 5 && (
          <div className="mt-4 text-center">
            <button
              onClick={() => onViewDigest?.(digest)}
              className="text-accent hover:text-accent/80 transition-colors font-medium"
            >
              View All {digest.articles.length} Articles →
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

