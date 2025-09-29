// User data model
export interface User {
  userId: string;
  farcasterId?: string;
  watchlist: string[]; // Array of asset symbols
  notificationPreferences: NotificationPreferences;
  tokenBalance: number;
  createdAt: Date;
  updatedAt: Date;
}

// Watchlist item data model
export interface WatchlistItem {
  symbol: string;
  assetName: string;
  addedDate: Date;
  userId: string;
}

// News article data model
export interface NewsArticle {
  articleId: string;
  title: string;
  source: string;
  publishDate: Date;
  url: string;
  summary: string;
  sentimentScore: number; // -1 to 1
  relatedAssets: string[]; // Array of asset symbols
  content?: string;
  imageUrl?: string;
}

// AI Analysis data model
export interface AIAnalysis {
  analysisId: string;
  eventId: string;
  eventType: 'market_event' | 'regulatory' | 'technical' | 'macroeconomic';
  summaryText: string;
  audioUrl?: string;
  videoUrl?: string;
  impactScore: number; // -1 to 1 (negative to positive impact)
  relatedAssets: string[];
  createdAt: Date;
}

// Notification preferences
export interface NotificationPreferences {
  email: boolean;
  push: boolean;
  digestFrequency: 'hourly' | 'daily' | 'weekly';
  breakingNews: boolean;
}

// Crypto asset data
export interface CryptoAsset {
  symbol: string;
  name: string;
  price: number;
  change24h: number;
  marketCap: number;
  volume24h: number;
  imageUrl?: string;
}

// Digest data
export interface Digest {
  id: string;
  userId: string;
  articles: NewsArticle[];
  aiAnalyses: AIAnalysis[];
  generatedAt: Date;
  isRead: boolean;
}

// API Response types
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

// Farcaster Frame types
export interface FrameData {
  fid: number;
  url: string;
  messageHash: string;
  timestamp: number;
  network: number;
  buttonIndex: number;
  inputText?: string;
  state?: string;
}

// Watchlist management types
export interface WatchlistAction {
  type: 'add' | 'remove' | 'update';
  symbol: string;
  userId: string;
}

// AI Analysis request types
export interface AIAnalysisRequest {
  eventType: string;
  eventDescription: string;
  relatedAssets: string[];
  userContext?: string;
}

// News API response types
export interface NewsApiResponse {
  articles: NewsArticle[];
  totalResults: number;
  hasMore: boolean;
}

// Token/NFT data types
export interface TokenData {
  symbol: string;
  name: string;
  contractAddress: string;
  decimals: number;
  balance?: string;
  price?: number;
}

// User session types
export interface UserSession {
  userId: string;
  walletAddress?: string;
  farcasterId?: string;
  isAuthenticated: boolean;
  sessionToken?: string;
}

// Component prop types
export interface ArticleCardProps {
  article: NewsArticle;
  onStar?: (articleId: string) => void;
  onDismiss?: (articleId: string) => void;
  isStarred?: boolean;
}

export interface MiniChartProps {
  symbol: string;
  data: Array<{ timestamp: number; price: number }>;
  timeframe: '1h' | '24h' | '7d' | '30d';
}

export interface WatchlistManagerProps {
  userId: string;
  onAssetAdd?: (symbol: string) => void;
  onAssetRemove?: (symbol: string) => void;
}

// Form types
export interface WatchlistFormData {
  symbol: string;
  assetName: string;
}

export interface NotificationSettingsFormData {
  email: boolean;
  push: boolean;
  digestFrequency: 'hourly' | 'daily' | 'weekly';
  breakingNews: boolean;
}

// Error types
export interface AppError {
  code: string;
  message: string;
  details?: any;
}

// Loading states
export interface LoadingState {
  isLoading: boolean;
  message?: string;
}

// Pagination types
export interface PaginationParams {
  page: number;
  limit: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    hasNext: boolean;
    hasPrev: boolean;
  };
}

