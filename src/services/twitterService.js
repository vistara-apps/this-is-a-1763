// Twitter API integration service
// This is a mock implementation for demonstration purposes
// In a real application, you would use the actual Twitter API v2

class TwitterService {
  constructor() {
    this.apiKey = process.env.TWITTER_API_KEY;
    this.apiSecret = process.env.TWITTER_API_SECRET;
    this.bearerToken = process.env.TWITTER_BEARER_TOKEN;
    this.baseURL = 'https://api.twitter.com/2';
  }

  /**
   * Search for tweets containing specific hashtag and link
   * @param {string} hashtag - Campaign hashtag to search for
   * @param {string} projectLink - Project link that must be included
   * @param {string} startTime - ISO string of campaign start time
   * @param {string} endTime - ISO string of campaign end time
   * @returns {Promise<Array>} Array of tweets
   */
  async searchTweets(hashtag, projectLink, startTime, endTime) {
    // Mock implementation - in real app, this would call Twitter API
    // Example query: "#SolarFlareGems https://solarflare.io -is:retweet"
    
    const mockTweets = [
      {
        id: '1745123456789',
        text: `Just discovered ${hashtag} - this project is going to revolutionize DeFi! 🚀 Check it out: ${projectLink}`,
        author_id: 'user123',
        created_at: '2024-01-16T10:30:00.000Z',
        public_metrics: {
          retweet_count: 23,
          like_count: 45,
          reply_count: 8,
          quote_count: 2
        },
        author: {
          id: 'user123',
          username: 'cryptohunter21',
          name: 'Crypto Hunter',
          verified: false,
          profile_image_url: 'https://pbs.twimg.com/profile_images/placeholder.jpg'
        }
      },
      {
        id: '1745123456790',
        text: `Bullish on ${hashtag}! Finally a DeFi project that makes sense 💎 ${projectLink}`,
        author_id: 'user456',
        created_at: '2024-01-21T14:20:00.000Z',
        public_metrics: {
          retweet_count: 34,
          like_count: 67,
          reply_count: 12,
          quote_count: 5
        },
        author: {
          id: 'user456',
          username: 'defimaxi',
          name: 'DeFi Maximalist',
          verified: false,
          profile_image_url: 'https://pbs.twimg.com/profile_images/placeholder.jpg'
        }
      }
    ];

    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    return mockTweets.filter(tweet => {
      const tweetTime = new Date(tweet.created_at);
      const start = new Date(startTime);
      const end = new Date(endTime);
      return tweetTime >= start && tweetTime <= end;
    });
  }

  /**
   * Get user information by user ID
   * @param {string} userId - Twitter user ID
   * @returns {Promise<Object>} User information
   */
  async getUserById(userId) {
    // Mock implementation
    const mockUsers = {
      'user123': {
        id: 'user123',
        username: 'cryptohunter21',
        name: 'Crypto Hunter',
        verified: false,
        public_metrics: {
          followers_count: 1247,
          following_count: 892,
          tweet_count: 3456
        }
      },
      'user456': {
        id: 'user456',
        username: 'defimaxi',
        name: 'DeFi Maximalist',
        verified: false,
        public_metrics: {
          followers_count: 2341,
          following_count: 567,
          tweet_count: 8901
        }
      }
    };

    await new Promise(resolve => setTimeout(resolve, 500));
    return mockUsers[userId] || null;
  }

  /**
   * Validate tweet content against campaign requirements
   * @param {Object} tweet - Tweet object
   * @param {string} hashtag - Required hashtag
   * @param {string} projectLink - Required project link
   * @returns {Object} Validation result
   */
  validateTweet(tweet, hashtag, projectLink) {
    const text = tweet.text.toLowerCase();
    const hasHashtag = text.includes(hashtag.toLowerCase());
    const hasProjectLink = text.includes(projectLink.toLowerCase());
    const isRetweet = tweet.referenced_tweets?.some(ref => ref.type === 'retweeted');
    
    return {
      isValid: hasHashtag && hasProjectLink && !isRetweet,
      hasHashtag,
      hasProjectLink,
      isRetweet,
      reasons: []
        .concat(!hasHashtag ? ['Missing required hashtag'] : [])
        .concat(!hasProjectLink ? ['Missing project link'] : [])
        .concat(isRetweet ? ['Retweets are not eligible'] : [])
    };
  }

  /**
   * Calculate engagement score for a tweet
   * @param {Object} tweet - Tweet object with public_metrics
   * @returns {number} Engagement score
   */
  calculateEngagementScore(tweet) {
    const metrics = tweet.public_metrics;
    if (!metrics) return 0;

    // Weighted scoring system
    const likeWeight = 1;
    const retweetWeight = 2;
    const replyWeight = 3;
    const quoteWeight = 2;

    return (
      (metrics.like_count * likeWeight) +
      (metrics.retweet_count * retweetWeight) +
      (metrics.reply_count * replyWeight) +
      ((metrics.quote_count || 0) * quoteWeight)
    );
  }

  /**
   * Transform Twitter API tweet to app format
   * @param {Object} tweet - Raw Twitter API tweet
   * @param {string} projectId - Campaign project ID
   * @returns {Object} Formatted tweet for app
   */
  transformTweet(tweet, projectId) {
    const engagementScore = this.calculateEngagementScore(tweet);
    
    return {
      tweetId: tweet.id,
      twitterUserId: tweet.author_id,
      authorUsername: `@${tweet.author.username}`,
      tweetText: tweet.text,
      tweetTimestamp: tweet.created_at,
      isVerified: false, // Will be set after validation
      onChainProofPresent: false, // Will be set after blockchain verification
      mappedWalletId: null, // Will be set after wallet mapping
      projectId: projectId,
      engagement: {
        likes: tweet.public_metrics.like_count,
        retweets: tweet.public_metrics.retweet_count,
        replies: tweet.public_metrics.reply_count,
        quotes: tweet.public_metrics.quote_count || 0
      },
      points: engagementScore
    };
  }
}

// Singleton instance
export const twitterService = new TwitterService();

// Export for testing
export { TwitterService };