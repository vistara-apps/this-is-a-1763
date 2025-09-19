import React, { useState } from 'react';
import { Trophy, Medal, Star, Coins, ExternalLink, Award } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ClaimButton } from './ClaimButton';

export function Leaderboard() {
  const { campaigns, participants, selectedCampaign, dispatch } = useApp();
  const [selectedCampaignId, setSelectedCampaignId] = useState(selectedCampaign);

  const currentCampaign = campaigns.find(c => c.projectId === selectedCampaignId);
  const campaignParticipants = participants
    .filter(p => p.projectId === selectedCampaignId)
    .sort((a, b) => b.totalPoints - a.totalPoints)
    .map((participant, index) => ({ ...participant, rank: index + 1 }));

  const getTierReward = (rank) => {
    if (!currentCampaign?.rewardAmountPerTier) return 0;
    
    if (rank === 1) return currentCampaign.rewardAmountPerTier.tier1;
    if (rank === 2) return currentCampaign.rewardAmountPerTier.tier2;
    if (rank === 3) return currentCampaign.rewardAmountPerTier.tier3;
    return 0;
  };

  const getRankIcon = (rank) => {
    switch (rank) {
      case 1:
        return <Trophy className="h-6 w-6 text-yellow-400" />;
      case 2:
        return <Medal className="h-6 w-6 text-gray-400" />;
      case 3:
        return <Award className="h-6 w-6 text-amber-600" />;
      default:
        return <Star className="h-6 w-6 text-text-secondary" />;
    }
  };

  const getRankStyle = (rank) => {
    switch (rank) {
      case 1:
        return 'from-yellow-400/20 to-yellow-600/20 border-yellow-400/30';
      case 2:
        return 'from-gray-400/20 to-gray-600/20 border-gray-400/30';
      case 3:
        return 'from-amber-400/20 to-amber-600/20 border-amber-400/30';
      default:
        return 'from-white/5 to-white/10 border-white/10';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-text-primary">Leaderboard</h1>
          <p className="text-text-secondary mt-1">
            Track top performers and claim your rewards
          </p>
        </div>
        
        {/* Campaign Selector */}
        <div className="w-full sm:w-64">
          <select
            value={selectedCampaignId}
            onChange={(e) => setSelectedCampaignId(e.target.value)}
            className="w-full px-4 py-2 bg-white/5 border border-white/20 rounded-lg text-text-primary focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
          >
            {campaigns.map((campaign) => (
              <option key={campaign.projectId} value={campaign.projectId} className="bg-surface">
                {campaign.projectName}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Campaign Info */}
      {currentCampaign && (
        <div className="glass-effect rounded-lg border border-white/10 p-6">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div>
              <h2 className="text-xl font-semibold text-text-primary mb-2">
                {currentCampaign.projectName}
              </h2>
              <div className="flex items-center gap-4 text-sm text-text-secondary">
                <span>{currentCampaign.campaignHashtag}</span>
                <span>•</span>
                <span>{currentCampaign.participantCount} participants</span>
                <span>•</span>
                <span>Ends {new Date(currentCampaign.endDate).toLocaleDateString()}</span>
              </div>
            </div>
            
            <div className="grid grid-cols-3 gap-4 text-center">
              <div className="p-3 bg-yellow-400/10 border border-yellow-400/30 rounded-lg">
                <div className="text-lg font-semibold text-yellow-400">
                  {currentCampaign.rewardAmountPerTier.tier1} SOL
                </div>
                <div className="text-xs text-text-secondary">1st Place</div>
              </div>
              <div className="p-3 bg-gray-400/10 border border-gray-400/30 rounded-lg">
                <div className="text-lg font-semibold text-gray-400">
                  {currentCampaign.rewardAmountPerTier.tier2} SOL
                </div>
                <div className="text-xs text-text-secondary">2nd Place</div>
              </div>
              <div className="p-3 bg-amber-400/10 border border-amber-400/30 rounded-lg">
                <div className="text-lg font-semibold text-amber-400">
                  {currentCampaign.rewardAmountPerTier.tier3} SOL
                </div>
                <div className="text-xs text-text-secondary">3rd Place</div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Leaderboard */}
      <div className="space-y-4">
        {campaignParticipants.length === 0 ? (
          <div className="glass-effect rounded-lg border border-white/10 p-12 text-center">
            <Trophy className="h-12 w-12 text-text-secondary mx-auto mb-4" />
            <h3 className="text-lg font-medium text-text-primary mb-2">No participants yet</h3>
            <p className="text-text-secondary">
              Be the first to participate in this campaign and climb the leaderboard!
            </p>
          </div>
        ) : (
          campaignParticipants.map((participant) => {
            const reward = getTierReward(participant.rank);
            
            return (
              <div
                key={participant.participantId}
                className={`glass-effect rounded-lg border p-6 bg-gradient-to-r ${getRankStyle(participant.rank)}`}
              >
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div className="flex items-center justify-center w-12 h-12 rounded-full bg-white/10">
                      {getRankIcon(participant.rank)}
                    </div>
                    
                    <div>
                      <div className="flex items-center gap-3 mb-1">
                        <h3 className="text-lg font-semibold text-text-primary">
                          {participant.twitterUsername}
                        </h3>
                        <span className="text-sm text-text-secondary">
                          #{participant.rank}
                        </span>
                      </div>
                      
                      <div className="flex items-center gap-4 text-sm text-text-secondary">
                        <div className="flex items-center gap-1">
                          <Star className="h-4 w-4" />
                          <span>{participant.totalPoints} points</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Coins className="h-4 w-4" />
                          <span className="font-mono text-xs">
                            {participant.primaryWalletAddress.slice(0, 4)}...{participant.primaryWalletAddress.slice(-4)}
                          </span>
                        </div>
                        <button className="flex items-center gap-1 text-accent hover:text-accent/80 transition-colors">
                          <ExternalLink className="h-3 w-3" />
                          <span>View Profile</span>
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    {reward > 0 && (
                      <div className="text-right">
                        <div className="text-lg font-semibold text-success">
                          {reward} SOL
                        </div>
                        <div className="text-xs text-text-secondary">
                          Reward Available
                        </div>
                      </div>
                    )}
                    
                    <ClaimButton 
                      participantId={participant.participantId}
                      rewardAmount={reward}
                      disabled={reward === 0}
                    />
                  </div>
                </div>

                {/* Progress bar for points */}
                <div className="mt-4">
                  <div className="flex justify-between text-xs text-text-secondary mb-1">
                    <span>Progress to next tier</span>
                    <span>{participant.totalPoints} points</span>
                  </div>
                  <div className="w-full bg-white/10 rounded-full h-2">
                    <div
                      className="bg-gradient-to-r from-accent to-primary rounded-full h-2 transition-all duration-500"
                      style={{
                        width: `${Math.min((participant.totalPoints / 150) * 100, 100)}%`
                      }}
                    />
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