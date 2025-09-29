import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { User, WatchlistItem, NotificationPreferences } from '@/lib/types'

interface UserState {
  // Current user
  user: User | null
  isAuthenticated: boolean

  // Watchlist
  watchlist: WatchlistItem[]

  // UI state
  isLoading: boolean
  error: string | null

  // Actions
  setUser: (user: User | null) => void
  updateUser: (updates: Partial<User>) => void
  addToWatchlist: (symbol: string, assetName: string) => void
  removeFromWatchlist: (symbol: string) => void
  updateNotificationPreferences: (preferences: NotificationPreferences) => void
  setLoading: (loading: boolean) => void
  setError: (error: string | null) => void
  clearError: () => void
}

export const useUserStore = create<UserState>()(
  persist(
    (set, get) => ({
      // Initial state
      user: null,
      isAuthenticated: false,
      watchlist: [],
      isLoading: false,
      error: null,

      // Actions
      setUser: (user) => set({
        user,
        isAuthenticated: !!user,
        watchlist: user?.watchlist.map(symbol => ({
          symbol,
          assetName: symbol, // Will be updated with proper names
          addedDate: new Date(),
          userId: user?.userId || ''
        })) || []
      }),

      updateUser: (updates) => set((state) => ({
        user: state.user ? { ...state.user, ...updates, updatedAt: new Date() } : null
      })),

      addToWatchlist: (symbol, assetName) => set((state) => {
        if (!state.user) return state

        const newItem: WatchlistItem = {
          symbol,
          assetName,
          addedDate: new Date(),
          userId: state.user.userId
        }

        const updatedWatchlist = [...state.watchlist, newItem]
        const updatedUser = {
          ...state.user,
          watchlist: [...state.user.watchlist, symbol],
          updatedAt: new Date()
        }

        return {
          watchlist: updatedWatchlist,
          user: updatedUser
        }
      }),

      removeFromWatchlist: (symbol) => set((state) => {
        if (!state.user) return state

        const updatedWatchlist = state.watchlist.filter(item => item.symbol !== symbol)
        const updatedUser = {
          ...state.user,
          watchlist: state.user.watchlist.filter(s => s !== symbol),
          updatedAt: new Date()
        }

        return {
          watchlist: updatedWatchlist,
          user: updatedUser
        }
      }),

      updateNotificationPreferences: (preferences) => set((state) => ({
        user: state.user ? {
          ...state.user,
          notificationPreferences: preferences,
          updatedAt: new Date()
        } : null
      })),

      setLoading: (loading) => set({ isLoading: loading }),

      setError: (error) => set({ error }),

      clearError: () => set({ error: null })
    }),
    {
      name: 'cryptopulse-user-store',
      partialize: (state) => ({
        user: state.user,
        watchlist: state.watchlist,
        isAuthenticated: state.isAuthenticated
      })
    }
  )
)

