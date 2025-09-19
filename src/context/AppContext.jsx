import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { campaignService } from '../services/campaignService.js';

const AppContext = createContext();

const initialState = {
  campaigns: [
    {
      projectId: '1',
      projectName: 'SolarFlare Token',
      twitterHandle: '@SolarFlareToken',
      campaignHashtag: '#SolarFlareGems',
      projectLink: 'https://solarflare.io',
      startDate: '2024-01-15',
      endDate: '2024-02-15',
      rewardToken: 'SOL',
      rewardAmountPerTier: { tier1: 5, tier2: 3, tier3: 1 },
      creationDate: '2024-01-10',
      status: 'active',
      totalRewards: 100,
      participantCount: 1247
    },
    {
      projectId: '2',
      projectName: 'CryptoVault DeFi',
      twitterHandle: '@CryptoVaultDeFi',
      campaignHashtag: '#VaultToTheMoon',
      projectLink: 'https://cryptovault.finance',
      startDate: '2024-01-20',
      endDate: '2024-02-20',
      rewardToken: 'SOL',
      rewardAmountPerTier: { tier1: 10, tier2: 5, tier3: 2 },
      creationDate: '2024-01-15',
      status: 'active',
      totalRewards: 200,
      participantCount: 892
    }
  ],
  tweets: [
    {
      tweetId: '1745123456789',
      twitterUserId: 'user123',
      authorUsername: '@cryptohunter21',
      tweetText: 'Just discovered #SolarFlareGems - this project is going to revolutionize DeFi! 🚀 Check it out: https://solarflare.io',
      tweetTimestamp: '2024-01-16T10:30:00Z',
      isVerified: true,
      onChainProofPresent: true,
      mappedWalletId: '9WzDXwBbmkg8ZTbNMqUxvQRAyrZzDsGYdLVL9zYtAWWM',
      projectId: '1',
      engagement: { likes: 45, retweets: 23, replies: 8 },
      points: 76
    },
    {
      tweetId: '1745123456790',
      twitterUserId: 'user456',
      authorUsername: '@defimaxi',
      tweetText: 'Bullish on #VaultToTheMoon! Finally a DeFi project that makes sense 💎 https://cryptovault.finance',
      tweetTimestamp: '2024-01-21T14:20:00Z',
      isVerified: true,
      onChainProofPresent: true,
      mappedWalletId: '7XzC5wudjE6M5f4dY8R9jAaT2BqP3VnG4cKsS9YtBWWM',
      projectId: '2',
      engagement: { likes: 67, retweets: 34, replies: 12 },
      points: 113
    },
    {
      tweetId: '1745123456791',
      twitterUserId: 'user789',
      authorUsername: '@solanabull',
      tweetText: 'GM! Another day, another gem! #SolarFlareGems is looking promising 🌟 https://solarflare.io',
      tweetTimestamp: '2024-01-17T08:15:00Z',
      isVerified: true,
      onChainProofPresent: true,
      mappedWalletId: '5QzA8vuEjF7L6g5eZ9S8kBbU3CrQ4WoH5dMtT8ZuCXXM',
      projectId: '1',
      engagement: { likes: 32, retweets: 18, replies: 5 },
      points: 55
    }
  ],
  participants: [
    {
      participantId: 'p1',
      twitterUserId: 'user123',
      twitterUsername: '@cryptohunter21',
      primaryWalletAddress: '9WzDXwBbmkg8ZTbNMqUxvQRAyrZzDsGYdLVL9zYtAWWM',
      totalPoints: 76,
      lastActiveDate: '2024-01-16',
      projectId: '1',
      rank: 1
    },
    {
      participantId: 'p2',
      twitterUserId: 'user456',
      twitterUsername: '@defimaxi',
      primaryWalletAddress: '7XzC5wudjE6M5f4dY8R9jAaT2BqP3VnG4cKsS9YtBWWM',
      totalPoints: 113,
      lastActiveDate: '2024-01-21',
      projectId: '2',
      rank: 1
    },
    {
      participantId: 'p3',
      twitterUserId: 'user789',
      twitterUsername: '@solanabull',
      primaryWalletAddress: '5QzA8vuEjF7L6g5eZ9S8kBbU3CrQ4WoH5dMtT8ZuCXXM',
      totalPoints: 55,
      lastActiveDate: '2024-01-17',
      projectId: '1',
      rank: 2
    }
  ],
  claims: [],
  selectedCampaign: '1'
};

function appReducer(state, action) {
  switch (action.type) {
    case 'ADD_CAMPAIGN':
      return {
        ...state,
        campaigns: [...state.campaigns, action.payload]
      };
    case 'UPDATE_CAMPAIGN':
      return {
        ...state,
        campaigns: state.campaigns.map(campaign =>
          campaign.projectId === action.payload.projectId
            ? { ...campaign, ...action.payload }
            : campaign
        )
      };
    case 'SELECT_CAMPAIGN':
      return {
        ...state,
        selectedCampaign: action.payload
      };
    case 'ADD_CLAIM':
      return {
        ...state,
        claims: [...state.claims, action.payload]
      };
    case 'ADD_TWEET':
      return {
        ...state,
        tweets: [...state.tweets, action.payload]
      };
    default:
      return state;
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  // Start monitoring active campaigns
  useEffect(() => {
    const activeCampaigns = state.campaigns.filter(c => c.status === 'active');
    const monitoringIds = [];

    activeCampaigns.forEach(campaign => {
      const monitoringId = campaignService.startCampaignMonitoring(
        campaign,
        (newTweet) => {
          dispatch({ type: 'ADD_TWEET', payload: newTweet });
        }
      );
      monitoringIds.push(monitoringId);
    });

    // Cleanup function
    return () => {
      monitoringIds.forEach(id => {
        campaignService.stopCampaignMonitoring(id);
      });
    };
  }, [state.campaigns]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      campaignService.cleanup();
    };
  }, []);

  const value = {
    ...state,
    dispatch,
    // Add helper functions
    getCampaignStats: (campaignId) => {
      const campaign = state.campaigns.find(c => c.projectId === campaignId);
      const campaignTweets = state.tweets.filter(t => t.projectId === campaignId);
      return campaignService.getCampaignStats(campaign, campaignTweets);
    },
    getLeaderboard: (campaignId) => {
      const campaignTweets = state.tweets.filter(t => t.projectId === campaignId);
      return campaignService.calculateLeaderboard(campaignTweets);
    }
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}