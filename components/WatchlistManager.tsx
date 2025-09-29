'use client'

import { useState } from 'react'
import { useUserStore } from '@/lib/stores/userStore'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { Input } from '@/components/ui/Input'
import { Plus, X, Search } from 'lucide-react'

const POPULAR_ASSETS = [
  'BTC', 'ETH', 'BNB', 'ADA', 'SOL', 'DOT', 'DOGE', 'AVAX', 'LTC', 'LINK',
  'UNI', 'AAVE', 'COMP', 'MKR', 'YFI', 'BAL', 'SUSHI', 'CRV', 'REN', 'BAT'
]

export function WatchlistManager() {
  const { watchlist, addToWatchlist, removeFromWatchlist } = useUserStore()
  const [searchTerm, setSearchTerm] = useState('')
  const [customAsset, setCustomAsset] = useState('')

  const filteredAssets = POPULAR_ASSETS.filter(asset =>
    asset.toLowerCase().includes(searchTerm.toLowerCase()) &&
    !watchlist.some(item => item.symbol === asset)
  )

  const handleAddAsset = (symbol: string, name: string = symbol) => {
    if (!watchlist.some(item => item.symbol === symbol)) {
      addToWatchlist(symbol, name)
    }
  }

  const handleRemoveAsset = (symbol: string) => {
    removeFromWatchlist(symbol)
  }

  const handleAddCustomAsset = () => {
    if (customAsset.trim() && !watchlist.some(item => item.symbol === customAsset.trim())) {
      addToWatchlist(customAsset.trim().toUpperCase(), customAsset.trim())
      setCustomAsset('')
    }
  }

  return (
    <div className="bg-card rounded-lg border border-border p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-semibold">Your Watchlist</h3>
        <Badge variant="secondary">
          {watchlist.length} assets
        </Badge>
      </div>

      {/* Current Watchlist */}
      {watchlist.length > 0 && (
        <div className="mb-6">
          <h4 className="text-sm font-medium text-muted-foreground mb-3">Watching</h4>
          <div className="flex flex-wrap gap-2">
            {watchlist.map((item) => (
              <Badge
                key={item.symbol}
                variant="default"
                className="flex items-center space-x-1 pr-1"
              >
                <span>{item.symbol}</span>
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-4 w-4 p-0 hover:bg-destructive hover:text-destructive-foreground"
                  onClick={() => handleRemoveAsset(item.symbol)}
                >
                  <X className="h-3 w-3" />
                </Button>
              </Badge>
            ))}
          </div>
        </div>
      )}

      {/* Add Custom Asset */}
      <div className="mb-6">
        <h4 className="text-sm font-medium text-muted-foreground mb-3">Add Custom Asset</h4>
        <div className="flex space-x-2">
          <Input
            placeholder="Enter asset symbol (e.g., BTC, ETH)"
            value={customAsset}
            onChange={(e) => setCustomAsset(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleAddCustomAsset()}
            className="flex-1"
          />
          <Button onClick={handleAddCustomAsset} disabled={!customAsset.trim()}>
            <Plus className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Popular Assets */}
      <div>
        <h4 className="text-sm font-medium text-muted-foreground mb-3">Popular Assets</h4>

        {/* Search */}
        <div className="relative mb-4">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search assets..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>

        {/* Asset Grid */}
        <div className="grid grid-cols-3 gap-2">
          {filteredAssets.slice(0, 12).map((asset) => (
            <Button
              key={asset}
              variant="outline"
              size="sm"
              className="justify-start"
              onClick={() => handleAddAsset(asset)}
            >
              <Plus className="h-3 w-3 mr-1" />
              {asset}
            </Button>
          ))}
        </div>

        {filteredAssets.length === 0 && searchTerm && (
          <p className="text-sm text-muted-foreground text-center py-4">
            No assets found matching "{searchTerm}"
          </p>
        )}
      </div>
    </div>
  )
}

