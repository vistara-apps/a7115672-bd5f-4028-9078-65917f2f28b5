'use client'

import { useEffect, useState } from 'react'
import { useUserStore } from '@/lib/stores/userStore'
import { useNewsStore } from '@/lib/stores/newsStore'
import { newsService } from '@/lib/api/news'
import { aiService } from '@/lib/api/ai'
import { farcasterService } from '@/lib/api/farcaster'
import { OnchainKitProvider } from '@coinbase/onchainkit'
import { base } from 'viem/chains'
import { AppShell } from '@/components/AppShell'
import { DigestView } from '@/components/DigestView'
import { WatchlistManager } from '@/components/WatchlistManager'
import { OnboardingFlow } from '@/components/OnboardingFlow'
import { LoadingSpinner } from '@/components/ui/LoadingSpinner'

export default function Home() {
  const { user, isAuthenticated, setUser } = useUserStore()
  const { articles, setArticles, setLoading, isLoading } = useNewsStore()
  const [showOnboarding, setShowOnboarding] = useState(false)

  useEffect(() => {
    // Check if user is authenticated via Farcaster
    const initApp = async () => {
      try {
        // Try to authenticate user
        const authenticatedUser = await farcasterService.authenticateUser(1) // Mock FID for now
        if (authenticatedUser) {
          setUser(authenticatedUser)
        } else {
          setShowOnboarding(true)
        }
      } catch (error) {
        console.error('Authentication error:', error)
        setShowOnboarding(true)
      }
    }

    initApp()
  }, [setUser])

  useEffect(() => {
    // Load initial news data
    const loadNews = async () => {
      if (!isAuthenticated) return

      setLoading(true)
      try {
        const watchlist = user?.watchlist || []
        const response = await newsService.getPersonalizedNews(watchlist)

        if (response.success && response.data) {
          // Process articles with AI
          const processedArticles = await aiService.processArticles(response.data.articles)
          setArticles(processedArticles, response.data.hasMore)
        }
      } catch (error) {
        console.error('Failed to load news:', error)
      } finally {
        setLoading(false)
      }
    }

    loadNews()
  }, [isAuthenticated, user?.watchlist, setArticles, setLoading])

  if (showOnboarding) {
    return (
      <OnchainKitProvider
        apiKey={process.env.NEXT_PUBLIC_ONCHAINKIT_API_KEY}
        chain={base}
      >
        <OnboardingFlow onComplete={() => setShowOnboarding(false)} />
      </OnchainKitProvider>
    )
  }

  if (!isAuthenticated || !user) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <LoadingSpinner />
      </div>
    )
  }

  return (
    <OnchainKitProvider
      apiKey={process.env.NEXT_PUBLIC_ONCHAINKIT_API_KEY}
      chain={base}
    >
      <AppShell>
        <div className="max-w-xl mx-auto px-4 py-6">
          {isLoading ? (
            <div className="flex justify-center py-12">
              <LoadingSpinner />
            </div>
          ) : (
            <>
              <DigestView />
              <div className="mt-8">
                <WatchlistManager />
              </div>
            </>
          )}
        </div>
      </AppShell>
    </OnchainKitProvider>
  )
}

