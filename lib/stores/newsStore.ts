import { create } from 'zustand'
import type { NewsArticle, Digest, AIAnalysis } from '@/lib/types'

interface NewsState {
  // Articles
  articles: NewsArticle[]
  featuredArticles: NewsArticle[]

  // AI Analyses
  analyses: AIAnalysis[]

  // Digests
  currentDigest: Digest | null
  digestHistory: Digest[]

  // UI state
  isLoading: boolean
  error: string | null
  hasMore: boolean
  currentPage: number

  // Actions
  setArticles: (articles: NewsArticle[], hasMore?: boolean) => void
  addArticles: (articles: NewsArticle[], hasMore?: boolean) => void
  setFeaturedArticles: (articles: NewsArticle[]) => void
  setAnalyses: (analyses: AIAnalysis[]) => void
  addAnalysis: (analysis: AIAnalysis) => void
  setCurrentDigest: (digest: Digest | null) => void
  addToDigestHistory: (digest: Digest) => void
  markDigestAsRead: (digestId: string) => void
  starArticle: (articleId: string) => void
  dismissArticle: (articleId: string) => void
  setLoading: (loading: boolean) => void
  setError: (error: string | null) => void
  clearError: () => void
  incrementPage: () => void
  resetPagination: () => void
}

export const useNewsStore = create<NewsState>()((set, get) => ({
  // Initial state
  articles: [],
  featuredArticles: [],
  analyses: [],
  currentDigest: null,
  digestHistory: [],
  isLoading: false,
  error: null,
  hasMore: true,
  currentPage: 1,

  // Actions
  setArticles: (articles, hasMore = false) => set({
    articles,
    hasMore,
    currentPage: 1
  }),

  addArticles: (newArticles, hasMore = false) => set((state) => ({
    articles: [...state.articles, ...newArticles],
    hasMore
  })),

  setFeaturedArticles: (articles) => set({ featuredArticles: articles }),

  setAnalyses: (analyses) => set({ analyses }),

  addAnalysis: (analysis) => set((state) => ({
    analyses: [analysis, ...state.analyses]
  })),

  setCurrentDigest: (digest) => set({ currentDigest: digest }),

  addToDigestHistory: (digest) => set((state) => ({
    digestHistory: [digest, ...state.digestHistory.slice(0, 9)] // Keep last 10
  })),

  markDigestAsRead: (digestId) => set((state) => ({
    digestHistory: state.digestHistory.map(digest =>
      digest.id === digestId ? { ...digest, isRead: true } : digest
    ),
    currentDigest: state.currentDigest?.id === digestId
      ? { ...state.currentDigest, isRead: true }
      : state.currentDigest
  })),

  starArticle: (articleId) => set((state) => ({
    articles: state.articles.map(article =>
      article.articleId === articleId
        ? { ...article, starred: true }
        : article
    ),
    featuredArticles: state.featuredArticles.map(article =>
      article.articleId === articleId
        ? { ...article, starred: true }
        : article
    )
  })),

  dismissArticle: (articleId) => set((state) => ({
    articles: state.articles.filter(article => article.articleId !== articleId),
    featuredArticles: state.featuredArticles.filter(article => article.articleId !== articleId)
  })),

  setLoading: (loading) => set({ isLoading: loading }),

  setError: (error) => set({ error }),

  clearError: () => set({ error: null }),

  incrementPage: () => set((state) => ({ currentPage: state.currentPage + 1 })),

  resetPagination: () => set({ currentPage: 1, hasMore: true })
}))

