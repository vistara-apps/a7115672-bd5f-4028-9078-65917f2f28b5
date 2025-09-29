// CryptoPulse AI Data Models

export interface User {
  userId: string;
  farcasterId?: string;
  watchlist: string[]; // Array of asset symbols
  notificationPreferences: NotificationPreferences;
  tokenBalance: number;
}

export interface NotificationPreferences {
  pushEnabled: boolean;
  digestFrequency: 'hourly' | 'daily' | 'weekly';
  breakingNewsEnabled: boolean;
}

export interface WatchlistItem {
  symbol: string;
  assetName: string;
  addedDate: Date;
}

export interface NewsArticle {
  articleId: string;
  title: string;
  source: string;
  publishDate: Date;
  url: string;
  summary: string;
  sentimentScore: number; // -1 to 1
  relatedAssets: string[]; // Array of asset symbols
  content?: string; // Full article content if available
}

export interface AIAnalysis {
  analysisId: string;
  eventId: string;
  eventType: 'protocol_update' | 'regulatory' | 'market_event' | 'technical';
  summaryText: string;
  audioUrl?: string;
  videoUrl?: string;
  impactScore: number; // -1 to 1 (negative to positive impact)
  relatedAssets: string[];
  createdAt: Date;
}

export interface Digest {
  id: string;
  title: string;
  articles: NewsArticle[];
  aiAnalyses: AIAnalysis[];
  generatedAt: Date;
  userId: string;
}

export interface MarketData {
  symbol: string;
  price: number;
  change24h: number;
  volume24h: number;
  marketCap?: number;
}

// API Response Types
export interface NewsAPIResponse {
  articles: NewsArticle[];
  totalResults: number;
}

export interface CryptoPriceResponse {
  [symbol: string]: {
    usd: number;
    usd_24h_change: number;
    usd_24h_vol: number;
    usd_market_cap?: number;
  };
}

// Component Props Types
export interface ArticleCardProps {
  article: NewsArticle;
  onReadMore?: (article: NewsArticle) => void;
  onStar?: (article: NewsArticle) => void;
  isStarred?: boolean;
}

export interface DigestCardProps {
  digest: Digest;
  onViewDigest?: (digest: Digest) => void;
}

export interface WatchlistManagerProps {
  watchlist: WatchlistItem[];
  onAddAsset?: (symbol: string, name: string) => void;
  onRemoveAsset?: (symbol: string) => void;
}

// Farcaster Types
export interface FarcasterUser {
  fid: number;
  username: string;
  displayName: string;
  pfp?: string;
  bio?: string;
}

// Frame Action Types
export interface FrameAction {
  type: 'view_digest' | 'add_to_watchlist' | 'share';
  data: any;
}

