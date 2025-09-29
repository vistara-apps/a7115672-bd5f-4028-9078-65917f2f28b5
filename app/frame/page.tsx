import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'CryptoPulse AI - Frame',
  description: 'Your AI-powered crypto news digest in Farcaster',
  openGraph: {
    title: 'CryptoPulse AI',
    description: 'Your AI-powered crypto news digest and market pulse',
    images: ['/api/og'],
  },
};

export default function FramePage() {
  return (
    <div className="min-h-screen bg-bg flex items-center justify-center p-4">
      <div className="max-w-md mx-auto bg-surface rounded-lg border border-border p-6 text-center">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-text-primary mb-2">CryptoPulse AI</h1>
          <p className="text-text-secondary">Your AI-powered crypto news digest</p>
        </div>

        <div className="space-y-4">
          <div className="bg-bg rounded-lg p-4 border border-border">
            <h3 className="font-semibold text-text-primary mb-2">Today's Digest</h3>
            <p className="text-sm text-text-secondary mb-3">
              Get personalized crypto insights powered by AI
            </p>
            <div className="flex space-x-2">
              <button className="flex-1 bg-accent text-text-primary py-2 px-4 rounded-md font-medium hover:bg-accent/80 transition-colors">
                View Digest
              </button>
              <button className="flex-1 bg-primary text-text-primary py-2 px-4 rounded-md font-medium hover:bg-primary/80 transition-colors">
                Add to Watchlist
              </button>
            </div>
          </div>

          <div className="text-xs text-text-secondary">
            Powered by Base • Built for Farcaster
          </div>
        </div>
      </div>
    </div>
  );
}

