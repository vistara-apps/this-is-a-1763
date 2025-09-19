# Tweet2Earn Maestro

Amplify your project's reach with incentivized community engagement.

A comprehensive platform for crypto projects to reward community members for promoting them on Twitter, with automated tracking and reward distribution on Solana.

## Features

### 🚀 Core Features

- **Automated Tweet Monitoring & Validation**: Scans Twitter for tweets containing project-specific hashtags and links, validates against on-chain activity
- **On-Chain Leaderboard & Claim System**: Immutable leaderboard with secure SOL reward distribution via wallet signature verification
- **Campaign Management Dashboard**: Intuitive interface for creating, monitoring, and managing Twitter engagement campaigns
- **Real-time Analytics**: Track campaign performance, engagement metrics, and participant activity
- **Pre-built Marketing Assets**: Ready-to-use promotional materials including tweet templates, Discord announcements, and banners

### 💎 Technical Highlights

- **Solana Integration**: Native wallet adapter support with secure transaction processing
- **Twitter API v2**: Real-time tweet monitoring and engagement tracking
- **Responsive Design**: Modern glass-morphism UI with dark theme
- **Real-time Updates**: Live campaign monitoring and leaderboard updates

## Tech Stack

- **Frontend**: React 18 + Vite
- **Styling**: Tailwind CSS with custom design system
- **Blockchain**: Solana Web3.js + Wallet Adapter
- **APIs**: Twitter API v2 integration
- **State Management**: React Context + Reducer

## Getting Started

### Prerequisites

- Node.js 16+ 
- npm or yarn
- Twitter Developer Account (for API access)
- Solana wallet (Phantom, Solflare, etc.)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd tweet2earn-maestro
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment setup**
   ```bash
   cp .env.example .env
   ```
   
   Fill in your Twitter API credentials:
   ```env
   TWITTER_API_KEY=your_api_key
   TWITTER_API_SECRET=your_api_secret  
   TWITTER_BEARER_TOKEN=your_bearer_token
   ```

4. **Start development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to `http://localhost:5173`

## Usage Guide

### For Project Administrators

1. **Connect Wallet**: Connect your Solana wallet using the wallet button in the top right
2. **Create Campaign**: 
   - Navigate to Campaigns tab
   - Click "New Campaign"
   - Fill in project details, hashtag, dates, and reward structure
   - Generate marketing assets
3. **Monitor Progress**: Track tweets, participants, and engagement in real-time
4. **Distribute Rewards**: Process reward claims through the leaderboard interface

### For Community Members

1. **Participate**: Tweet about the project using the required hashtag and link
2. **Track Performance**: View your position on the leaderboard
3. **Claim Rewards**: Connect wallet and claim SOL rewards directly

## Campaign Configuration

### Required Fields
- **Project Name**: Your project's name
- **Campaign Hashtag**: Unique hashtag (e.g., #YourProjectGems)
- **Project Link**: Official project website
- **Campaign Period**: Start and end dates
- **Reward Structure**: SOL amounts for Tier 1, 2, and 3 winners

### Validation Rules
- Tweets must contain the exact hashtag
- Tweets must include the project link
- Retweets are not eligible
- Participants need on-chain activity during campaign period

## API Integration

### Twitter API Setup

1. Apply for Twitter Developer access
2. Create a new app in the Twitter Developer Portal
3. Generate API keys and bearer token
4. Configure rate limits and permissions

### Solana Integration

The app uses Solana devnet by default. For production:

1. Update `SOLANA_RPC_URL` to mainnet
2. Ensure sufficient SOL for reward distribution
3. Test thoroughly on devnet first

## Architecture

### Services Layer

- **TwitterService**: Handles tweet search, validation, and engagement scoring
- **SolanaService**: Manages wallet validation, transaction processing, and reward distribution  
- **CampaignService**: Orchestrates monitoring, validation, and leaderboard calculation

### Component Structure

```
src/
├── components/          # React components
│   ├── AppShell.jsx    # Main layout and navigation
│   ├── Dashboard.jsx   # Overview dashboard
│   ├── CampaignSetup.jsx # Campaign management
│   ├── Leaderboard.jsx # Rankings and claims
│   └── TweetMonitor.jsx # Real-time tweet tracking
├── context/            # State management
├── services/           # Business logic and API integration
└── hooks/              # Custom React hooks
```

## Design System

### Color Palette
- **Primary**: `hsl(210, 90%, 55%)` - Main brand color
- **Accent**: `hsl(180, 85%, 60%)` - Highlight color
- **Success**: `hsl(140, 60%, 50%)` - Success states
- **Background**: `hsl(220, 20%, 10%)` - Dark theme base

### Typography
- **Font Family**: Inter
- **Display**: 2xl, semibold
- **Headline**: xl, medium  
- **Body**: base, normal

## Deployment

### Build for Production

```bash
npm run build
```

### Deploy to Vercel

```bash
npm install -g vercel
vercel
```

### Environment Variables

Set the following in your deployment environment:
- `TWITTER_API_KEY`
- `TWITTER_API_SECRET` 
- `TWITTER_BEARER_TOKEN`
- `SOLANA_RPC_URL`

## Security Considerations

- **API Keys**: Never expose Twitter API keys in client-side code
- **Wallet Security**: All transactions require user signature verification
- **Rate Limiting**: Implement proper rate limiting for API calls
- **Input Validation**: Validate all user inputs and external data

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For support and questions:
- Create an issue in the GitHub repository
- Join our Discord community
- Email: support@tweet2earnmaestro.com

## Roadmap

- [ ] Multi-token reward support
- [ ] Advanced analytics dashboard
- [ ] Mobile app development
- [ ] Integration with additional social platforms
- [ ] NFT reward distribution
- [ ] DAO governance features

---

**Built with ❤️ for the Solana ecosystem**