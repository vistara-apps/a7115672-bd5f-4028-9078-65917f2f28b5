# CryptoPulse AI

Your AI-powered crypto news digest and market pulse - a Base Mini App built for Farcaster.

## 🚀 Features

- **Personalized Crypto News Digest**: AI-curated daily news based on your watchlist
- **AI Micro-Analysis**: Brief AI-generated audio/text breakdowns of market events
- **Bite-Sized Explanations**: Simple AI explainers for complex crypto concepts
- **Watchlist Integration**: Manage your crypto portfolio and get tailored insights
- **Farcaster Integration**: Share insights and interact within the Farcaster ecosystem
- **Base Mini App**: Built on Base for seamless crypto-native experiences

## 🛠️ Tech Stack

- **Framework**: Next.js 14 with TypeScript
- **Styling**: Tailwind CSS with custom design system
- **AI**: OpenAI GPT and Anthropic Claude integration
- **APIs**:
  - NewsAPI for crypto news aggregation
  - CoinGecko for market data
  - Farcaster Hub API for social features
- **Blockchain**: Base network integration

## 📦 Installation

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
# Edit .env.local with your API keys
```

4. Run the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🔧 Configuration

### Required Environment Variables

- `NEXT_PUBLIC_NEWS_API_KEY`: NewsAPI key for crypto news
- `NEXT_PUBLIC_OPENAI_API_KEY`: OpenAI API key for AI features
- `NEXT_PUBLIC_FARCASTER_HUB_API_KEY`: Farcaster Hub API key
- `NEXT_PUBLIC_APP_URL`: Your app's URL

### Optional Environment Variables

- `NEXT_PUBLIC_ANTHROPIC_API_KEY`: Anthropic API key (alternative to OpenAI)
- `NEXT_PUBLIC_BASE_RPC_URL`: Base RPC endpoint

## 🎨 Design System

The app uses a custom design system optimized for crypto users:

- **Colors**: Dark theme with accent colors for crypto branding
- **Typography**: Inter font family for modern, readable text
- **Components**: Modular, reusable UI components
- **Motion**: Smooth animations with cubic-bezier easing

## 📱 Features Overview

### AI Digest
- Daily personalized news summaries
- Sentiment analysis of market news
- AI-generated market impact assessments

### Watchlist Management
- Add/remove cryptocurrencies
- Real-time price tracking
- Personalized news filtering

### Farcaster Integration
- Frame support for in-app experiences
- Social sharing of insights
- User identity verification

### Market Data
- Real-time cryptocurrency prices
- 24h change indicators
- Volume and market cap data

## 🚀 Deployment

### Build for Production

```bash
npm run build
npm start
```

### Deploy to Vercel

1. Connect your repository to Vercel
2. Add environment variables in Vercel dashboard
3. Deploy automatically on push to main branch

### Base Mini App Deployment

For Base Mini App deployment:
1. Ensure Base RPC integration
2. Configure wallet connections
3. Test on Base testnet before mainnet

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/your-feature`
3. Commit changes: `git commit -m 'Add your feature'`
4. Push to branch: `git push origin feature/your-feature`
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- Built with [Next.js](https://nextjs.org/)
- Powered by [Base](https://base.org/)
- Integrated with [Farcaster](https://farcaster.xyz/)
- AI features by [OpenAI](https://openai.com/) and [Anthropic](https://anthropic.com/)

