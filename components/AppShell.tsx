'use client'

import { ReactNode } from 'react'
import { useUserStore } from '@/lib/stores/userStore'
import { Button } from '@/components/ui/Button'
import { Settings, TrendingUp, User, Bell } from 'lucide-react'

interface AppShellProps {
  children: ReactNode
}

export function AppShell({ children }: AppShellProps) {
  const { user } = useUserStore()

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="max-w-xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <TrendingUp className="h-6 w-6 text-accent" />
            <h1 className="text-xl font-bold">CryptoPulse AI</h1>
          </div>

          <div className="flex items-center space-x-2">
            <Button variant="ghost" size="sm">
              <Bell className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="sm">
              <Settings className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="sm">
              <User className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">
        {children}
      </main>

      {/* Bottom Navigation */}
      <nav className="sticky bottom-0 z-50 w-full border-t border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="max-w-xl mx-auto px-4 h-16 flex items-center justify-between">
          <Button variant="ghost" className="flex-1 flex flex-col items-center space-y-1">
            <TrendingUp className="h-5 w-5" />
            <span className="text-xs">Digest</span>
          </Button>

          <Button variant="ghost" className="flex-1 flex flex-col items-center space-y-1">
            <User className="h-5 w-5" />
            <span className="text-xs">Watchlist</span>
          </Button>

          <Button variant="ghost" className="flex-1 flex flex-col items-center space-y-1">
            <Bell className="h-5 w-5" />
            <span className="text-xs">Alerts</span>
          </Button>

          <Button variant="ghost" className="flex-1 flex flex-col items-center space-y-1">
            <Settings className="h-5 w-5" />
            <span className="text-xs">Settings</span>
          </Button>
        </div>
      </nav>
    </div>
  )
}

