'use client';

import { useState, useEffect } from 'react';
import { NewsArticle, Digest, WatchlistItem, MarketData } from '../lib/types';
import { NewsAPI } from '../lib/api/news';
import { CryptoAPI } from '../lib/api/crypto';
import { AIAPI } from '../lib/api/ai';
import { ArticleCard } from './components/ArticleCard';
import { DigestCard } from './components/DigestCard';
import { WatchlistManager } from './components/WatchlistManager';
import { MiniChart } from './components/MiniChart';

export default function HomePage() {
  const [articles, setArticles] = useState<NewsArticle[]>([]);
  const [digest, setDigest] = useState<Digest | null>(null);
  const [watchlist, setWatchlist] = useState<WatchlistItem[]>([]);
  const [marketData, setMarketData] = useState<MarketData[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'digest' | 'news' | 'watchlist'>('digest');

  useEffect(() => {
    loadInitialData();
  }, []);

  const loadInitialData = async () => {
    try {
      setLoading(true);

      // Load news articles
      const newsData = await NewsAPI.fetchCryptoNews();
      setArticles(newsData);

      // Load market data for popular cryptos
      const popularSymbols = ['BTC', 'ETH', 'ADA', 'SOL', 'DOT', 'AVAX', 'MATIC', 'LINK'];
      const marketPrices = await CryptoAPI.getCryptoPrices(popularSymbols);
      setMarketData(marketPrices);

      // Generate AI digest
      const analysis = await AIAPI.generateMarketAnalysis(newsData.slice(0, 5), marketPrices);
      const newDigest: Digest = {
        id: `digest-${Date.now()}`,
        title: 'Daily Crypto Pulse',
        articles: newsData.slice(0, 10),
        aiAnalyses: [analysis],
        generatedAt: new Date(),
        userId: 'default-user'
      };
      setDigest(newDigest);

      // Load default watchlist
      const defaultWatchlist: WatchlistItem[] = [
        { symbol: 'BTC', assetName: 'Bitcoin', addedDate: new Date() },
        { symbol: 'ETH', assetName: 'Ethereum', addedDate: new Date() },
        { symbol: 'ADA', assetName: 'Cardano', addedDate: new Date() }
      ];
      setWatchlist(defaultWatchlist);

    } catch (error) {
      console.error('Error loading initial data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddToWatchlist = (symbol: string, name: string) => {
    const newItem: WatchlistItem = {
      symbol,
      assetName: name,
      addedDate: new Date()
    };
    setWatchlist(prev => [...prev, newItem]);
  };

  const handleRemoveFromWatchlist = (symbol: string) => {
    setWatchlist(prev => prev.filter(item => item.symbol !== symbol));
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-bg flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-accent mx-auto mb-4"></div>
          <p className="text-text-secondary">Loading your crypto pulse...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-bg">
      {/* Header */}
      <header className="border-b border-border bg-surface">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-text-primary">CryptoPulse AI</h1>
              <p className="text-text-secondary mt-1">Your AI-powered crypto news digest and market pulse</p>
            </div>
            <div className="flex items-center space-x-4">
              <div className="text-right">
                <p className="text-sm text-text-secondary">Market Overview</p>
                <div className="flex items-center space-x-2 mt-1">
                  {marketData.slice(0, 3).map((crypto) => (
                    <div key={crypto.symbol} className="text-xs">
                      <span className="text-text-primary font-medium">{crypto.symbol}</span>
                      <span className={`ml-1 ${crypto.change24h >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                        {crypto.change24h >= 0 ? '+' : ''}{crypto.change24h.toFixed(1)}%
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation Tabs */}
      <nav className="border-b border-border bg-surface">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex space-x-8">
            {[
              { id: 'digest', label: 'AI Digest', icon: '🧠' },
              { id: 'news', label: 'Latest News', icon: '📰' },
              { id: 'watchlist', label: 'Watchlist', icon: '⭐' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`py-4 px-2 border-b-2 font-medium text-sm transition-colors ${
                  activeTab === tab.id
                    ? 'border-accent text-accent'
                    : 'border-transparent text-text-secondary hover:text-text-primary'
                }`}
              >
                <span className="mr-2">{tab.icon}</span>
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        {activeTab === 'digest' && digest && (
          <div className="space-y-8">
            <div>
              <h2 className="text-2xl font-bold text-text-primary mb-6">Today's AI Digest</h2>
              <DigestCard digest={digest} />
            </div>

            {/* Market Overview */}
            <div>
              <h3 className="text-xl font-semibold text-text-primary mb-4">Market Overview</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {marketData.slice(0, 8).map((crypto) => (
                  <div key={crypto.symbol} className="bg-surface rounded-lg p-4 border border-border">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-medium text-text-primary">{crypto.symbol}</span>
                      <span className={`text-sm font-medium ${crypto.change24h >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                        {crypto.change24h >= 0 ? '+' : ''}{crypto.change24h.toFixed(1)}%
                      </span>
                    </div>
                    <div className="text-2xl font-bold text-text-primary mb-1">
                      ${crypto.price.toLocaleString()}
                    </div>
                    <div className="text-xs text-text-secondary">
                      Vol: ${(crypto.volume24h / 1000000).toFixed(0)}M
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'news' && (
          <div>
            <h2 className="text-2xl font-bold text-text-primary mb-6">Latest Crypto News</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {articles.map((article) => (
                <ArticleCard
                  key={article.articleId}
                  article={article}
                  onReadMore={(article) => window.open(article.url, '_blank')}
                />
              ))}
            </div>
          </div>
        )}

        {activeTab === 'watchlist' && (
          <div className="space-y-8">
            <div>
              <h2 className="text-2xl font-bold text-text-primary mb-6">Your Watchlist</h2>
              <WatchlistManager
                watchlist={watchlist}
                onAddAsset={handleAddToWatchlist}
                onRemoveAsset={handleRemoveFromWatchlist}
              />
            </div>

            {/* Watchlist Market Data */}
            {watchlist.length > 0 && (
              <div>
                <h3 className="text-xl font-semibold text-text-primary mb-4">Watchlist Performance</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {watchlist.map((item) => {
                    const marketInfo = marketData.find(m => m.symbol === item.symbol);
                    return (
                      <div key={item.symbol} className="bg-surface rounded-lg p-4 border border-border">
                        <div className="flex items-center justify-between mb-2">
                          <span className="font-medium text-text-primary">{item.assetName}</span>
                          <span className="text-sm text-text-secondary">{item.symbol}</span>
                        </div>
                        {marketInfo ? (
                          <>
                            <div className="text-xl font-bold text-text-primary mb-1">
                              ${marketInfo.price.toLocaleString()}
                            </div>
                            <div className={`text-sm font-medium ${marketInfo.change24h >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                              {marketInfo.change24h >= 0 ? '+' : ''}{marketInfo.change24h.toFixed(2)}%
                            </div>
                          </>
                        ) : (
                          <div className="text-sm text-text-secondary">Price data unavailable</div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}

