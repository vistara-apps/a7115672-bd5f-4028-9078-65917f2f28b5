# CryptoPulse AI

Your AI-powered crypto news digest and market pulse.

## Overview

CryptoPulse AI is a comprehensive Base Mini App that delivers personalized cryptocurrency news digests and market insights. Built with Next.js, TypeScript, and integrated with Farcaster Frames, it provides users with AI-powered analysis of crypto market events.

## Features

### Core Features
- **Personalized Crypto News Digest**: AI-curated daily/hourly news based on user's watchlist
- **AI Micro-Analysis**: Brief AI-generated audio/text breakdowns of market-moving events
- **Bite-Sized Explanations**: Simple AI-generated explainers for complex crypto concepts
- **Watchlist Integration**: Customizable asset tracking with AI curation

### Technical Features
- **Farcaster Integration**: Full Frame support for social interactions
- **Wallet Connection**: Coinbase Wallet and MetaMask integration
- **AI-Powered Analysis**: OpenAI/Anthropic integration for content generation
- **Multi-Source News**: NewsAPI, CoinMarketCap, and CryptoCompare integration
- **Tokenized Business Model**: NFT-gated premium features

## Tech Stack

- **Frontend**: Next.js 14, React 18, TypeScript
- **Styling**: Tailwind CSS with custom design system
- **State Management**: Zustand
- **Blockchain**: Base network, Farcaster Frames
- **AI**: OpenAI GPT-4, Anthropic Claude
- **APIs**: NewsAPI, CoinMarketCap, CryptoCompare
- **Wallet**: Coinbase Wallet SDK, MetaMask

## Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn
- API keys for external services

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd cryptopulse-ai
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env.local
```

Edit `.env.local` with your API keys:
```env
NEXT_PUBLIC_OPENAI_API_KEY=your_openai_key
NEXT_PUBLIC_NEYNAR_API_KEY=your_neynar_key
NEXT_PUBLIC_NEWSAPI_KEY=your_newsapi_key
# ... other keys
```

4. Run the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
├── app/                    # Next.js app directory
│   ├── api/               # API routes
│   │   ├── ai/           # AI analysis endpoints
│   │   ├── frame/        # Farcaster Frame endpoints
│   │   └── news/         # News API endpoints
│   ├── components/       # React components
│   ├── globals.css       # Global styles
│   ├── layout.tsx        # Root layout
│   └── page.tsx          # Home page
├── components/           # Reusable components
│   ├── ui/              # UI components (Button, Input, etc.)
│   ├── AppShell.tsx     # Main app layout
│   ├── ArticleCard.tsx  # News article component
│   ├── DigestView.tsx   # News digest display
│   └── WatchlistManager.tsx # Watchlist management
├── lib/                 # Utility libraries
│   ├── api/            # API client functions
│   ├── stores/         # Zustand state stores
│   ├── types/          # TypeScript type definitions
│   └── utils/          # Helper functions
└── public/             # Static assets
```

## API Endpoints

### News API
- `GET /api/news` - Fetch personalized or general crypto news
- Query parameters: `page`, `limit`, `watchlist`

### AI Analysis API
- `POST /api/ai/analyze` - Generate AI market analysis
- Body: `{ eventType, eventDescription, relatedAssets, userContext }`

### Farcaster Frame API
- `POST /api/frame` - Handle Frame interactions
- `GET /api/frame/image` - Generate Frame images

## Design System

### Colors
- **Background**: Dark blue-gray (`hsl(230, 20%, 12%)`)
- **Accent**: Orange (`hsl(31, 90%, 55%)`)
- **Primary**: Blue (`hsl(240, 85%, 55%)`)
- **Text**: Light gray (`hsl(0, 0%, 95%)`)

### Typography
- Display: 3xl/4xl bold
- Heading: xl/2xl semibold
- Body: base/lg normal
- Caption: sm medium

### Components
- AppShell: Main layout with header and navigation
- ArticleCard: News article display with actions
- WatchlistManager: Asset watchlist management
- DigestView: News digest with AI insights

## Business Model

### Tokenized Features
- **Free Tier**: Basic news digest, limited AI analysis
- **Premium Tier**: Advanced AI analysis, audio breakdowns, priority alerts
- **Token Gating**: NFT ownership unlocks premium features
- **Dynamic Pricing**: Based on usage and market conditions

### Monetization
- Subscription fees for premium features
- Micro-transactions for custom reports
- NFT marketplace for exclusive content access

## Deployment

### Environment Setup
1. Configure production environment variables
2. Set up Base network RPC endpoints
3. Configure Farcaster Frame metadata
4. Set up monitoring and analytics

### Build Commands
```bash
npm run build
npm start
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Acknowledgments

- Built with [Next.js](https://nextjs.org/)
- Powered by [Base](https://base.org/)
- Integrated with [Farcaster](https://farcaster.xyz/)
- AI provided by [OpenAI](https://openai.com/) and [Anthropic](https://anthropic.com/)

