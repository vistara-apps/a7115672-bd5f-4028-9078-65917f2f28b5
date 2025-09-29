import { MarketData, CryptoPriceResponse } from '../types';

export class CryptoAPI {
  private static readonly COINGECKO_API_URL = 'https://api.coingecko.com/api/v3';
  private static readonly COINMARKETCAP_API_URL = 'https://pro-api.coinmarketcap.com/v1';

  static async getCryptoPrices(symbols: string[]): Promise<MarketData[]> {
    try {
      // Convert symbols to CoinGecko IDs
      const coinIds = symbols.map(symbol => this.symbolToCoinGeckoId(symbol)).filter(Boolean);

      if (coinIds.length === 0) return [];

      const response = await fetch(
        `${this.COINGECKO_API_URL}/simple/price?ids=${coinIds.join(',')}&vs_currencies=usd&include_24hr_change=true&include_24hr_vol=true&include_market_cap=true`
      );

      if (!response.ok) {
        throw new Error(`CoinGecko API error: ${response.status}`);
      }

      const data: CryptoPriceResponse = await response.json();

      return Object.entries(data).map(([coinId, priceData]) => ({
        symbol: this.coinGeckoIdToSymbol(coinId),
        price: priceData.usd,
        change24h: priceData.usd_24h_change || 0,
        volume24h: priceData.usd_24h_vol || 0,
        marketCap: priceData.usd_market_cap
      }));
    } catch (error) {
      console.error('Error fetching crypto prices:', error);
      // Return mock data for development
      return this.getMockPrices(symbols);
    }
  }

  static async getTopCryptos(limit: number = 100): Promise<MarketData[]> {
    try {
      const response = await fetch(
        `${this.COINGECKO_API_URL}/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=${limit}&page=1&sparkline=false&price_change_percentage=24h`
      );

      if (!response.ok) {
        throw new Error(`CoinGecko API error: ${response.status}`);
      }

      const data = await response.json();

      return data.map((coin: any) => ({
        symbol: coin.symbol.toUpperCase(),
        price: coin.current_price,
        change24h: coin.price_change_percentage_24h || 0,
        volume24h: coin.total_volume || 0,
        marketCap: coin.market_cap
      }));
    } catch (error) {
      console.error('Error fetching top cryptos:', error);
      return [];
    }
  }

  private static symbolToCoinGeckoId(symbol: string): string {
    const symbolMap: { [key: string]: string } = {
      'BTC': 'bitcoin',
      'ETH': 'ethereum',
      'BNB': 'binancecoin',
      'ADA': 'cardano',
      'SOL': 'solana',
      'DOT': 'polkadot',
      'AVAX': 'avalanche-2',
      'MATIC': 'matic-network',
      'LINK': 'chainlink',
      'UNI': 'uniswap',
      'AAVE': 'aave',
      'SUSHI': 'sushi',
      'COMP': 'compound-governance-token',
      'MKR': 'maker',
      'YFI': 'yearn-finance',
      'BAL': 'balancer',
      'CRV': 'curve-dao-token',
      'OP': 'optimism',
      'ARB': 'arbitrum'
    };

    return symbolMap[symbol.toUpperCase()] || '';
  }

  private static coinGeckoIdToSymbol(coinId: string): string {
    const idMap: { [key: string]: string } = {
      'bitcoin': 'BTC',
      'ethereum': 'ETH',
      'binancecoin': 'BNB',
      'cardano': 'ADA',
      'solana': 'SOL',
      'polkadot': 'DOT',
      'avalanche-2': 'AVAX',
      'matic-network': 'MATIC',
      'chainlink': 'LINK',
      'uniswap': 'UNI',
      'aave': 'AAVE',
      'sushi': 'SUSHI',
      'compound-governance-token': 'COMP',
      'maker': 'MKR',
      'yearn-finance': 'YFI',
      'balancer': 'BAL',
      'curve-dao-token': 'CRV',
      'optimism': 'OP',
      'arbitrum': 'ARB'
    };

    return idMap[coinId] || coinId.toUpperCase();
  }

  private static getMockPrices(symbols: string[]): MarketData[] {
    const mockData: { [key: string]: MarketData } = {
      'BTC': { symbol: 'BTC', price: 45000, change24h: 2.5, volume24h: 25000000000, marketCap: 850000000000 },
      'ETH': { symbol: 'ETH', price: 2800, change24h: -1.2, volume24h: 15000000000, marketCap: 330000000000 },
      'ADA': { symbol: 'ADA', price: 0.45, change24h: 5.1, volume24h: 800000000, marketCap: 15000000000 },
      'SOL': { symbol: 'SOL', price: 95, change24h: 8.3, volume24h: 3000000000, marketCap: 35000000000 },
      'DOT': { symbol: 'DOT', price: 7.2, change24h: -0.8, volume24h: 500000000, marketCap: 8000000000 },
      'AVAX': { symbol: 'AVAX', price: 35, change24h: 3.7, volume24h: 800000000, marketCap: 12000000000 },
      'MATIC': { symbol: 'MATIC', price: 0.85, change24h: 1.9, volume24h: 400000000, marketCap: 7500000000 },
      'LINK': { symbol: 'LINK', price: 15.2, change24h: -2.1, volume24h: 600000000, marketCap: 8500000000 },
      'UNI': { symbol: 'UNI', price: 6.8, change24h: 4.2, volume24h: 300000000, marketCap: 4500000000 },
      'AAVE': { symbol: 'AAVE', price: 95, change24h: 6.5, volume24h: 200000000, marketCap: 1300000000 }
    };

    return symbols.map(symbol => mockData[symbol]).filter(Boolean);
  }
}

