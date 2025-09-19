// Campaign monitoring and management service
import { twitterService } from './twitterService.js';
import { solanaService } from './solanaService.js';

class CampaignService {
  constructor() {
    this.monitoringIntervals = new Map();
    this.processingQueue = [];
  }

  /**
   * Start monitoring a campaign for new tweets
   * @param {Object} campaign - Campaign configuration
   * @param {Function} onTweetFound - Callback for when new tweets are found
   * @returns {string} Monitoring ID
   */
  startCampaignMonitoring(campaign, onTweetFound) {
    const monitoringId = `monitor_${campaign.projectId}_${Date.now()}`;
    
    const monitorFunction = async () => {
      try {
        console.log(`Monitoring campaign: ${campaign.projectName}`);
        
        // Search for new tweets
        const tweets = await twitterService.searchTweets(
          campaign.campaignHashtag,
          campaign.projectLink,
          campaign.startDate,
          campaign.endDate
        );

        // Process each tweet
        for (const tweet of tweets) {
          const processedTweet = await this.processTweet(tweet, campaign);
          if (processedTweet && onTweetFound) {
            onTweetFound(processedTweet);
          }
        }

      } catch (error) {
        console.error(`Error monitoring campaign ${campaign.projectId}:`, error);
      }
    };

    // Run monitoring every 5 minutes (in production, this might be more frequent)
    const interval = setInterval(monitorFunction, 5 * 60 * 1000);
    this.monitoringIntervals.set(monitoringId, interval);

    // Run once immediately
    monitorFunction();

    return monitoringId;
  }

  /**
   * Stop monitoring a campaign
   * @param {string} monitoringId - Monitoring ID to stop
   */
  stopCampaignMonitoring(monitoringId) {
    const interval = this.monitoringIntervals.get(monitoringId);
    if (interval) {
      clearInterval(interval);
      this.monitoringIntervals.delete(monitoringId);
      console.log(`Stopped monitoring: ${monitoringId}`);
    }
  }

  /**
   * Process a single tweet for campaign validation
   * @param {Object} tweet - Raw tweet data
   * @param {Object} campaign - Campaign configuration
   * @returns {Promise<Object>} Processed tweet
   */
  async processTweet(tweet, campaign) {
    try {
      // Transform tweet to app format
      const appTweet = twitterService.transformTweet(tweet, campaign.projectId);

      // Validate tweet content
      const validation = twitterService.validateTweet(
        tweet,
        campaign.campaignHashtag,
        campaign.projectLink
      );

      if (!validation.isValid) {
        console.log(`Tweet ${tweet.id} failed validation:`, validation.reasons);
        return null;
      }

      // Mark as initially verified for content
      appTweet.isVerified = true;

      // Queue for blockchain validation
      this.queueForBlockchainValidation(appTweet, campaign);

      return appTweet;

    } catch (error) {
      console.error('Error processing tweet:', error);
      return null;
    }
  }

  /**
   * Queue tweet for blockchain validation
   * @param {Object} tweet - Processed tweet
   * @param {Object} campaign - Campaign configuration
   */
  queueForBlockchainValidation(tweet, campaign) {
    this.processingQueue.push({
      tweet,
      campaign,
      timestamp: Date.now()
    });

    // Process queue if not already processing
    this.processBlockchainValidationQueue();
  }

  /**
   * Process blockchain validation queue
   */
  async processBlockchainValidationQueue() {
    if (this.processingQueue.length === 0) return;

    const item = this.processingQueue.shift();
    const { tweet, campaign } = item;

    try {
      // In a real implementation, you would need to map Twitter users to wallet addresses
      // For demo purposes, we'll use mock wallet addresses
      const mockWalletAddress = this.generateMockWalletAddress(tweet.twitterUserId);
      
      // Validate wallet activity during campaign period
      const validation = await solanaService.validateWalletActivity(
        mockWalletAddress,
        campaign.startDate,
        campaign.endDate
      );

      if (validation.isValid) {
        tweet.onChainProofPresent = true;
        tweet.mappedWalletId = mockWalletAddress;
        console.log(`Blockchain validation successful for tweet ${tweet.tweetId}`);
      } else {
        console.log(`Blockchain validation failed for tweet ${tweet.tweetId}:`, validation.reason);
      }

    } catch (error) {
      console.error('Error in blockchain validation:', error);
    }

    // Continue processing queue
    if (this.processingQueue.length > 0) {
      setTimeout(() => this.processBlockchainValidationQueue(), 1000);
    }
  }

  /**
   * Generate mock wallet address for demo purposes
   * @param {string} twitterUserId - Twitter user ID
   * @returns {string} Mock Solana wallet address
   */
  generateMockWalletAddress(twitterUserId) {
    // Generate a consistent mock address based on user ID
    const mockAddresses = {
      'user123': '9WzDXwBbmkg8ZTbNMqUxvQRAyrZzDsGYdLVL9zYtAWWM',
      'user456': '7XzC5wudjE6M5f4dY8R9jAaT2BqP3VnG4cKsS9YtBWWM',
      'user789': '5QzA8vuEjF7L6g5eZ9S8kBbU3CrQ4WoH5dMtT8ZuCXXM'
    };

    return mockAddresses[twitterUserId] || '3NzYmEZqCqFqJH1xKSgUWGLxP2s8ZfTyABcD4eFgHiJk';
  }

  /**
   * Calculate leaderboard rankings for a campaign
   * @param {Array} tweets - Array of tweets for the campaign
   * @returns {Array} Ranked participants
   */
  calculateLeaderboard(tweets) {
    const participantScores = new Map();

    // Aggregate scores by participant
    tweets.forEach(tweet => {
      if (!tweet.isVerified || !tweet.onChainProofPresent) return;

      const userId = tweet.twitterUserId;
      const currentScore = participantScores.get(userId) || {
        twitterUserId: userId,
        twitterUsername: tweet.authorUsername,
        primaryWalletAddress: tweet.mappedWalletId,
        totalPoints: 0,
        tweetCount: 0,
        lastActiveDate: tweet.tweetTimestamp
      };

      currentScore.totalPoints += tweet.points;
      currentScore.tweetCount += 1;
      currentScore.lastActiveDate = tweet.tweetTimestamp;

      participantScores.set(userId, currentScore);
    });

    // Convert to array and sort by points
    const participants = Array.from(participantScores.values())
      .sort((a, b) => b.totalPoints - a.totalPoints)
      .map((participant, index) => ({
        ...participant,
        participantId: `p_${participant.twitterUserId}`,
        rank: index + 1
      }));

    return participants;
  }

  /**
   * Get campaign statistics
   * @param {Object} campaign - Campaign object
   * @param {Array} tweets - Campaign tweets
   * @returns {Object} Campaign statistics
   */
  getCampaignStats(campaign, tweets) {
    const validTweets = tweets.filter(t => t.isVerified);
    const verifiedTweets = tweets.filter(t => t.isVerified && t.onChainProofPresent);
    const uniqueParticipants = new Set(validTweets.map(t => t.twitterUserId)).size;
    
    const totalEngagement = validTweets.reduce((sum, tweet) => 
      sum + tweet.engagement.likes + tweet.engagement.retweets + tweet.engagement.replies, 0
    );

    return {
      totalTweets: tweets.length,
      validTweets: validTweets.length,
      verifiedTweets: verifiedTweets.length,
      uniqueParticipants,
      totalEngagement,
      averageEngagement: validTweets.length > 0 ? Math.round(totalEngagement / validTweets.length) : 0,
      completionRate: validTweets.length > 0 ? Math.round((verifiedTweets.length / validTweets.length) * 100) : 0
    };
  }

  /**
   * Process reward distribution for campaign winners
   * @param {Array} winners - Array of winning participants
   * @param {Object} rewardStructure - Reward tier structure
   * @returns {Promise<Array>} Distribution results
   */
  async distributeRewards(winners, rewardStructure) {
    const results = [];

    for (const winner of winners) {
      let rewardAmount = 0;
      
      switch (winner.rank) {
        case 1:
          rewardAmount = rewardStructure.tier1;
          break;
        case 2:
          rewardAmount = rewardStructure.tier2;
          break;
        case 3:
          rewardAmount = rewardStructure.tier3;
          break;
        default:
          continue; // No reward for ranks beyond 3
      }

      try {
        const distributionResult = await solanaService.distributeReward(
          winner.primaryWalletAddress,
          rewardAmount
        );

        results.push({
          participantId: winner.participantId,
          rank: winner.rank,
          rewardAmount,
          success: distributionResult.success,
          transaction: distributionResult.transaction,
          error: distributionResult.error
        });

      } catch (error) {
        results.push({
          participantId: winner.participantId,
          rank: winner.rank,
          rewardAmount,
          success: false,
          error: error.message
        });
      }
    }

    return results;
  }

  /**
   * Clean up all monitoring intervals
   */
  cleanup() {
    for (const [id, interval] of this.monitoringIntervals) {
      clearInterval(interval);
    }
    this.monitoringIntervals.clear();
    this.processingQueue = [];
  }
}

// Singleton instance
export const campaignService = new CampaignService();

// Export for testing
export { CampaignService };