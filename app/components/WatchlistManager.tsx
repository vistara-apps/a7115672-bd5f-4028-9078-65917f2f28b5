'use client';

import { useState } from 'react';
import { WatchlistManagerProps } from '../../lib/types';

export function WatchlistManager({ watchlist, onAddAsset, onRemoveAsset }: WatchlistManagerProps) {
  const [newAssetSymbol, setNewAssetSymbol] = useState('');
  const [newAssetName, setNewAssetName] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);

  const popularAssets = [
    { symbol: 'BTC', name: 'Bitcoin' },
    { symbol: 'ETH', name: 'Ethereum' },
    { symbol: 'ADA', name: 'Cardano' },
    { symbol: 'SOL', name: 'Solana' },
    { symbol: 'DOT', name: 'Polkadot' },
    { symbol: 'AVAX', name: 'Avalanche' },
    { symbol: 'MATIC', name: 'Polygon' },
    { symbol: 'LINK', name: 'Chainlink' },
    { symbol: 'UNI', name: 'Uniswap' },
    { symbol: 'AAVE', name: 'Aave' },
    { symbol: 'SUSHI', name: 'Sushi' },
    { symbol: 'COMP', name: 'Compound' },
    { symbol: 'MKR', name: 'Maker' },
    { symbol: 'YFI', name: 'Yearn Finance' },
    { symbol: 'BAL', name: 'Balancer' },
    { symbol: 'CRV', name: 'Curve DAO' },
    { symbol: 'OP', name: 'Optimism' },
    { symbol: 'ARB', name: 'Arbitrum' }
  ];

  const handleAddAsset = () => {
    if (newAssetSymbol && newAssetName) {
      onAddAsset?.(newAssetSymbol.toUpperCase(), newAssetName);
      setNewAssetSymbol('');
      setNewAssetName('');
      setShowAddForm(false);
    }
  };

  const handleQuickAdd = (symbol: string, name: string) => {
    onAddAsset?.(symbol, name);
  };

  return (
    <div className="space-y-6">
      {/* Current Watchlist */}
      <div>
        <h3 className="text-lg font-semibold text-text-primary mb-4">Your Assets</h3>
        {watchlist.length === 0 ? (
          <div className="text-center py-8 text-text-secondary">
            <p className="mb-4">Your watchlist is empty</p>
            <p className="text-sm">Add some cryptocurrencies to get personalized news and insights</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {watchlist.map((item) => (
              <div key={item.symbol} className="bg-bg rounded-lg p-4 border border-border">
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <span className="font-medium text-text-primary">{item.assetName}</span>
                    <span className="text-sm text-text-secondary ml-2">({item.symbol})</span>
                  </div>
                  <button
                    onClick={() => onRemoveAsset?.(item.symbol)}
                    className="text-text-secondary hover:text-red-400 transition-colors"
                  >
                    ✕
                  </button>
                </div>
                <div className="text-xs text-text-secondary">
                  Added {item.addedDate.toLocaleDateString()}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Add Asset Section */}
      <div className="border-t border-border pt-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-text-primary">Add Assets</h3>
          <button
            onClick={() => setShowAddForm(!showAddForm)}
            className="text-accent hover:text-accent/80 transition-colors font-medium"
          >
            {showAddForm ? 'Cancel' : '+ Add Custom Asset'}
          </button>
        </div>

        {/* Custom Asset Form */}
        {showAddForm && (
          <div className="bg-bg rounded-lg p-4 border border-border mb-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">
                  Symbol
                </label>
                <input
                  type="text"
                  value={newAssetSymbol}
                  onChange={(e) => setNewAssetSymbol(e.target.value)}
                  placeholder="e.g., BTC"
                  className="w-full px-3 py-2 bg-surface border border-border rounded-md text-text-primary placeholder-text-secondary focus:outline-none focus:ring-2 focus:ring-accent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">
                  Name
                </label>
                <input
                  type="text"
                  value={newAssetName}
                  onChange={(e) => setNewAssetName(e.target.value)}
                  placeholder="e.g., Bitcoin"
                  className="w-full px-3 py-2 bg-surface border border-border rounded-md text-text-primary placeholder-text-secondary focus:outline-none focus:ring-2 focus:ring-accent"
                />
              </div>
            </div>
            <button
              onClick={handleAddAsset}
              disabled={!newAssetSymbol || !newAssetName}
              className="px-4 py-2 bg-accent text-text-primary rounded-md font-medium hover:bg-accent/80 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Add Asset
            </button>
          </div>
        )}

        {/* Popular Assets */}
        <div>
          <h4 className="text-md font-medium text-text-primary mb-3">Popular Assets</h4>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
            {popularAssets.map((asset) => {
              const isInWatchlist = watchlist.some(item => item.symbol === asset.symbol);
              return (
                <button
                  key={asset.symbol}
                  onClick={() => !isInWatchlist && handleQuickAdd(asset.symbol, asset.name)}
                  disabled={isInWatchlist}
                  className={`p-3 rounded-lg border transition-colors text-left ${
                    isInWatchlist
                      ? 'bg-accent/20 border-accent text-accent cursor-not-allowed'
                      : 'bg-bg border-border hover:border-accent text-text-primary hover:text-accent'
                  }`}
                >
                  <div className="font-medium text-sm">{asset.symbol}</div>
                  <div className="text-xs text-text-secondary truncate">{asset.name}</div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

