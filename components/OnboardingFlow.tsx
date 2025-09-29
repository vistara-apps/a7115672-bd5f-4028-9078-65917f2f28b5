'use client'

import { useState } from 'react'
import { useUserStore } from '@/lib/stores/userStore'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Badge } from '@/components/ui/Badge'
import { farcasterService } from '@/lib/api/farcaster'
import { Wallet, TrendingUp, Bell, Check } from 'lucide-react'

interface OnboardingFlowProps {
  onComplete: () => void
}

const STEPS = ['welcome', 'wallet', 'farcaster', 'watchlist', 'preferences', 'complete'] as const
type Step = typeof STEPS[number]

const POPULAR_ASSETS = [
  'BTC', 'ETH', 'BNB', 'ADA', 'SOL', 'DOT', 'DOGE', 'AVAX', 'LTC', 'LINK'
]

export function OnboardingFlow({ onComplete }: OnboardingFlowProps) {
  const { setUser, addToWatchlist } = useUserStore()
  const [currentStep, setCurrentStep] = useState<Step>('welcome')
  const [selectedAssets, setSelectedAssets] = useState<string[]>([])
  const [farcasterId, setFarcasterId] = useState('')
  const [notificationsEnabled, setNotificationsEnabled] = useState(true)
  const [digestFrequency, setDigestFrequency] = useState<'hourly' | 'daily' | 'weekly'>('daily')

  const nextStep = () => {
    const currentIndex = STEPS.indexOf(currentStep)
    if (currentIndex < STEPS.length - 1) {
      setCurrentStep(STEPS[currentIndex + 1])
    }
  }

  const prevStep = () => {
    const currentIndex = STEPS.indexOf(currentStep)
    if (currentIndex > 0) {
      setCurrentStep(STEPS[currentIndex - 1])
    }
  }

  const handleAssetToggle = (asset: string) => {
    setSelectedAssets(prev =>
      prev.includes(asset)
        ? prev.filter(a => a !== asset)
        : [...prev, asset]
    )
  }

  const handleComplete = async () => {
    try {
      // Create user profile
      const user = {
        userId: farcasterId || `user_${Date.now()}`,
        farcasterId: farcasterId || undefined,
        watchlist: selectedAssets,
        notificationPreferences: {
          email: false,
          push: notificationsEnabled,
          digestFrequency,
          breakingNews: true
        },
        tokenBalance: 0,
        createdAt: new Date(),
        updatedAt: new Date()
      }

      setUser(user)

      // Add selected assets to watchlist
      selectedAssets.forEach(asset => {
        addToWatchlist(asset, asset)
      })

      onComplete()
    } catch (error) {
      console.error('Onboarding error:', error)
    }
  }

  const renderStep = () => {
    switch (currentStep) {
      case 'welcome':
        return (
          <div className="text-center space-y-6">
            <div className="flex justify-center">
              <TrendingUp className="h-16 w-16 text-accent" />
            </div>
            <div>
              <h1 className="text-3xl font-bold mb-4">Welcome to CryptoPulse AI</h1>
              <p className="text-muted-foreground text-lg">
                Your AI-powered crypto news digest and market insights platform.
                Get personalized news, analysis, and market intelligence tailored to your interests.
              </p>
            </div>
            <Button onClick={nextStep} size="lg">
              Get Started
            </Button>
          </div>
        )

      case 'wallet':
        return (
          <div className="text-center space-y-6">
            <div className="flex justify-center">
              <Wallet className="h-16 w-16 text-accent" />
            </div>
            <div>
              <h2 className="text-2xl font-bold mb-4">Connect Your Wallet</h2>
              <p className="text-muted-foreground">
                Connect your wallet to access personalized features and tokenized benefits.
              </p>
            </div>
            <div className="space-y-4">
              <Button className="w-full" size="lg">
                Connect Coinbase Wallet
              </Button>
              <Button variant="outline" className="w-full" size="lg">
                Connect MetaMask
              </Button>
              <Button variant="ghost" onClick={nextStep}>
                Skip for now
              </Button>
            </div>
          </div>
        )

      case 'farcaster':
        return (
          <div className="text-center space-y-6">
            <div className="flex justify-center">
              <div className="h-16 w-16 bg-accent rounded-full flex items-center justify-center">
                <span className="text-2xl">🟣</span>
              </div>
            </div>
            <div>
              <h2 className="text-2xl font-bold mb-4">Connect Farcaster</h2>
              <p className="text-muted-foreground mb-4">
                Link your Farcaster account for enhanced social features and identity verification.
              </p>
              <Input
                placeholder="Enter your Farcaster ID (optional)"
                value={farcasterId}
                onChange={(e) => setFarcasterId(e.target.value)}
                className="text-center"
              />
            </div>
            <div className="space-y-4">
              <Button onClick={nextStep} size="lg">
                Continue
              </Button>
              <Button variant="ghost" onClick={nextStep}>
                Skip
              </Button>
            </div>
          </div>
        )

      case 'watchlist':
        return (
          <div className="space-y-6">
            <div className="text-center">
              <h2 className="text-2xl font-bold mb-4">Build Your Watchlist</h2>
              <p className="text-muted-foreground">
                Select the cryptocurrencies you want to track. We'll personalize your news digest based on these assets.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {POPULAR_ASSETS.map((asset) => (
                <Button
                  key={asset}
                  variant={selectedAssets.includes(asset) ? "default" : "outline"}
                  onClick={() => handleAssetToggle(asset)}
                  className="justify-start"
                >
                  {selectedAssets.includes(asset) && <Check className="h-4 w-4 mr-2" />}
                  {asset}
                </Button>
              ))}
            </div>

            {selectedAssets.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {selectedAssets.map((asset) => (
                  <Badge key={asset} variant="secondary">
                    {asset}
                  </Badge>
                ))}
              </div>
            )}

            <Button onClick={nextStep} className="w-full" size="lg">
              Continue ({selectedAssets.length} selected)
            </Button>
          </div>
        )

      case 'preferences':
        return (
          <div className="space-y-6">
            <div className="text-center">
              <div className="flex justify-center mb-4">
                <Bell className="h-16 w-16 text-accent" />
              </div>
              <h2 className="text-2xl font-bold mb-4">Notification Preferences</h2>
              <p className="text-muted-foreground">
                Choose how you want to receive updates and digests.
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 border border-border rounded-lg">
                <div>
                  <h3 className="font-medium">Push Notifications</h3>
                  <p className="text-sm text-muted-foreground">Get notified about important market events</p>
                </div>
                <Button
                  variant={notificationsEnabled ? "default" : "outline"}
                  onClick={() => setNotificationsEnabled(!notificationsEnabled)}
                >
                  {notificationsEnabled ? 'On' : 'Off'}
                </Button>
              </div>

              <div className="space-y-2">
                <h3 className="font-medium">Digest Frequency</h3>
                <div className="grid grid-cols-3 gap-2">
                  {(['hourly', 'daily', 'weekly'] as const).map((freq) => (
                    <Button
                      key={freq}
                      variant={digestFrequency === freq ? "default" : "outline"}
                      onClick={() => setDigestFrequency(freq)}
                      className="capitalize"
                    >
                      {freq}
                    </Button>
                  ))}
                </div>
              </div>
            </div>

            <Button onClick={nextStep} className="w-full" size="lg">
              Complete Setup
            </Button>
          </div>
        )

      case 'complete':
        return (
          <div className="text-center space-y-6">
            <div className="flex justify-center">
              <div className="h-16 w-16 bg-accent rounded-full flex items-center justify-center">
                <Check className="h-8 w-8 text-white" />
              </div>
            </div>
            <div>
              <h2 className="text-2xl font-bold mb-4">You're All Set!</h2>
              <p className="text-muted-foreground">
                Welcome to CryptoPulse AI. Your personalized crypto news experience awaits.
              </p>
            </div>
            <Button onClick={handleComplete} size="lg">
              Start Exploring
            </Button>
          </div>
        )

      default:
        return null
    }
  }

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-card rounded-lg border border-border p-8">
        {/* Progress Indicator */}
        <div className="flex justify-center mb-8">
          <div className="flex space-x-2">
            {STEPS.map((step, index) => (
              <div
                key={step}
                className={`h-2 w-8 rounded-full ${
                  STEPS.indexOf(currentStep) >= index
                    ? 'bg-accent'
                    : 'bg-muted'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Step Content */}
        {renderStep()}

        {/* Navigation */}
        {currentStep !== 'welcome' && currentStep !== 'complete' && (
          <div className="flex justify-between mt-8">
            <Button variant="outline" onClick={prevStep}>
              Back
            </Button>
            <Button onClick={nextStep}>
              Next
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}

