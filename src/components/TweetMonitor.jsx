import React, { useState } from 'react';
import { TwitterEmbed } from './TwitterEmbed';
import { Search, Filter, RefreshCw, Twitter, CheckCircle, XCircle, Eye } from 'lucide-react';
import { useApp } from '../context/AppContext';

export function TweetMonitor() {
  const { tweets, campaigns, selectedCampaign } = useApp();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCampaign, setFilterCampaign] = useState(selectedCampaign);
  const [filterStatus, setFilterStatus] = useState('all');
  const [refreshing, setRefreshing] = useState(false);

  const handleRefresh = async () => {
    setRefreshing(true);
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1500));
    setRefreshing(false);
  };

  const filteredTweets = tweets.filter(tweet => {
    const matchesSearch = tweet.tweetText.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         tweet.authorUsername.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCampaign = filterCampaign === 'all' || tweet.projectId === filterCampaign;
    const matchesStatus = filterStatus === 'all' || 
                         (filterStatus === 'verified' && tweet.isVerified) ||
                         (filterStatus === 'unverified' && !tweet.isVerified);
    
    return matchesSearch && matchesCampaign && matchesStatus;
  });

  const stats = {
    total: tweets.length,
    verified: tweets.filter(t => t.isVerified).length,
    onChain: tweets.filter(t => t.onChainProofPresent).length,
    pending: tweets.filter(t => !t.isVerified).length
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-text-primary">Tweet Monitor</h1>
          <p className="text-text-secondary mt-1">
            Real-time tracking and validation of campaign tweets
          </p>
        </div>
        
        <button
          onClick={handleRefresh}
          disabled={refreshing}
          className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-accent to-primary text-white rounded-lg hover:opacity-90 transition-opacity disabled:opacity-50"
        >
          <RefreshCw className={`h-4 w-4 ${refreshing ? 'animate-spin' : ''}`} />
          {refreshing ? 'Refreshing...' : 'Refresh'}
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="glass-effect rounded-lg border border-white/10 p-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-primary/20 rounded-lg">
              <Twitter className="h-5 w-5 text-primary" />
            </div>
            <div>
              <div className="text-lg font-semibold text-text-primary">{stats.total}</div>
              <div className="text-sm text-text-secondary">Total Tweets</div>
            </div>
          </div>
        </div>

        <div className="glass-effect rounded-lg border border-white/10 p-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-success/20 rounded-lg">
              <CheckCircle className="h-5 w-5 text-success" />
            </div>
            <div>
              <div className="text-lg font-semibold text-text-primary">{stats.verified}</div>
              <div className="text-sm text-text-secondary">Verified</div>
            </div>
          </div>
        </div>

        <div className="glass-effect rounded-lg border border-white/10 p-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-accent/20 rounded-lg">
              <Eye className="h-5 w-5 text-accent" />
            </div>
            <div>
              <div className="text-lg font-semibold text-text-primary">{stats.onChain}</div>
              <div className="text-sm text-text-secondary">On-Chain Proof</div>
            </div>
          </div>
        </div>

        <div className="glass-effect rounded-lg border border-white/10 p-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-warning/20 rounded-lg">
              <XCircle className="h-5 w-5 text-warning" />
            </div>
            <div>
              <div className="text-lg font-semibold text-text-primary">{stats.pending}</div>
              <div className="text-sm text-text-secondary">Pending</div>
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="glass-effect rounded-lg border border-white/10 p-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-text-secondary" />
            <input
              type="text"
              placeholder="Search tweets or users..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-white/5 border border-white/20 rounded-lg text-text-primary placeholder:text-text-secondary focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
            />
          </div>

          <select
            value={filterCampaign}
            onChange={(e) => setFilterCampaign(e.target.value)}
            className="px-4 py-2 bg-white/5 border border-white/20 rounded-lg text-text-primary focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
          >
            <option value="all" className="bg-surface">All Campaigns</option>
            {campaigns.map((campaign) => (
              <option key={campaign.projectId} value={campaign.projectId} className="bg-surface">
                {campaign.projectName}
              </option>
            ))}
          </select>

          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="px-4 py-2 bg-white/5 border border-white/20 rounded-lg text-text-primary focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
          >
            <option value="all" className="bg-surface">All Status</option>
            <option value="verified" className="bg-surface">Verified</option>
            <option value="unverified" className="bg-surface">Unverified</option>
          </select>
        </div>
      </div>

      {/* Tweets List */}
      <div className="space-y-4">
        {filteredTweets.length === 0 ? (
          <div className="glass-effect rounded-lg border border-white/10 p-12 text-center">
            <Twitter className="h-12 w-12 text-text-secondary mx-auto mb-4" />
            <h3 className="text-lg font-medium text-text-primary mb-2">No tweets found</h3>
            <p className="text-text-secondary">
              {searchTerm ? 'Try adjusting your search filters' : 'Tweets will appear here as they are detected'}
            </p>
          </div>
        ) : (
          filteredTweets.map((tweet) => {
            const campaign = campaigns.find(c => c.projectId === tweet.projectId);
            
            return (
              <div key={tweet.tweetId} className="glass-effect rounded-lg border border-white/10 overflow-hidden">
                <div className="p-6">
                  <div className="flex flex-col lg:flex-row lg:items-start gap-4">
                    <div className="flex-1">
                      <TwitterEmbed tweet={tweet} campaign={campaign} />
                    </div>
                    
                    <div className="lg:w-64 space-y-4">
                      {/* Status */}
                      <div className="flex items-center gap-2">
                        {tweet.isVerified ? (
                          <div className="flex items-center gap-2 px-3 py-1 bg-success/20 border border-success/30 rounded-full">
                            <CheckCircle className="h-4 w-4 text-success" />
                            <span className="text-sm text-success">Verified</span>
                          </div>
                        ) : (
                          <div className="flex items-center gap-2 px-3 py-1 bg-warning/20 border border-warning/30 rounded-full">
                            <XCircle className="h-4 w-4 text-warning" />
                            <span className="text-sm text-warning">Pending</span>
                          </div>
                        )}
                      </div>

                      {/* Metrics */}
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-text-secondary">Points:</span>
                          <span className="text-text-primary font-medium">{tweet.points}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-text-secondary">Likes:</span>
                          <span className="text-text-primary">{tweet.engagement.likes}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-text-secondary">Retweets:</span>
                          <span className="text-text-primary">{tweet.engagement.retweets}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-text-secondary">Replies:</span>
                          <span className="text-text-primary">{tweet.engagement.replies}</span>
                        </div>
                      </div>

                      {/* On-chain proof */}
                      {tweet.onChainProofPresent && (
                        <div className="p-3 bg-accent/10 border border-accent/30 rounded-lg">
                          <div className="flex items-center gap-2 mb-2">
                            <CheckCircle className="h-4 w-4 text-accent" />
                            <span className="text-sm font-medium text-accent">On-Chain Verified</span>
                          </div>
                          <div className="text-xs text-text-secondary">
                            Wallet: {tweet.mappedWalletId.slice(0, 8)}...{tweet.mappedWalletId.slice(-8)}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}