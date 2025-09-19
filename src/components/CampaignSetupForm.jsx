import React, { useState, useEffect } from 'react';
import { ArrowLeft, Save, Download, Copy, Hash, Link, Calendar, DollarSign } from 'lucide-react';

export function CampaignSetupForm({ campaign, onSave, onCancel }) {
  const [formData, setFormData] = useState({
    projectName: '',
    twitterHandle: '',
    campaignHashtag: '',
    projectLink: '',
    startDate: '',
    endDate: '',
    rewardToken: 'SOL',
    totalRewards: '',
    tier1Reward: '',
    tier2Reward: '',
    tier3Reward: ''
  });

  const [showMarketing, setShowMarketing] = useState(false);

  useEffect(() => {
    if (campaign) {
      setFormData({
        projectName: campaign.projectName || '',
        twitterHandle: campaign.twitterHandle || '',
        campaignHashtag: campaign.campaignHashtag || '',
        projectLink: campaign.projectLink || '',
        startDate: campaign.startDate || '',
        endDate: campaign.endDate || '',
        rewardToken: campaign.rewardToken || 'SOL',
        totalRewards: campaign.totalRewards?.toString() || '',
        tier1Reward: campaign.rewardAmountPerTier?.tier1?.toString() || '',
        tier2Reward: campaign.rewardAmountPerTier?.tier2?.toString() || '',
        tier3Reward: campaign.rewardAmountPerTier?.tier3?.toString() || ''
      });
    }
  }, [campaign]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const campaignData = {
      projectName: formData.projectName,
      twitterHandle: formData.twitterHandle,
      campaignHashtag: formData.campaignHashtag,
      projectLink: formData.projectLink,
      startDate: formData.startDate,
      endDate: formData.endDate,
      rewardToken: formData.rewardToken,
      totalRewards: parseFloat(formData.totalRewards),
      rewardAmountPerTier: {
        tier1: parseFloat(formData.tier1Reward),
        tier2: parseFloat(formData.tier2Reward),
        tier3: parseFloat(formData.tier3Reward)
      }
    };

    onSave(campaignData);
  };

  const marketingAssets = {
    tweet: `🚀 Exciting news! We're launching a Tweet2Earn campaign with ${formData.totalRewards} SOL in rewards!\n\nTweet about ${formData.projectName} with ${formData.campaignHashtag} and your wallet address to earn rewards!\n\n${formData.projectLink}\n\n#Crypto #Solana #Tweet2Earn`,
    
    thread: [
      `🧵 1/ BIG ANNOUNCEMENT: ${formData.projectName} Tweet2Earn Campaign is LIVE! 🎉`,
      `2/ 💰 Total Reward Pool: ${formData.totalRewards} SOL\n🏆 Tier 1: ${formData.tier1Reward} SOL\n🥈 Tier 2: ${formData.tier2Reward} SOL\n🥉 Tier 3: ${formData.tier3Reward} SOL`,
      `3/ How to participate:\n✅ Tweet about ${formData.projectName}\n✅ Include ${formData.campaignHashtag}\n✅ Include ${formData.projectLink}\n✅ Connect your wallet to claim rewards`,
      `4/ Campaign runs from ${formData.startDate} to ${formData.endDate}\n\nStart tweeting and earn SOL! 🌟`
    ],
    
    discord: `🎉 **TWEET2EARN CAMPAIGN LIVE!** 🎉\n\n💎 **${formData.projectName}** is launching an epic Twitter campaign!\n\n💰 **${formData.totalRewards} SOL** in total rewards\n🏆 **Top prizes:** ${formData.tier1Reward} SOL, ${formData.tier2Reward} SOL, ${formData.tier3Reward} SOL\n\n**How to participate:**\n✅ Tweet about ${formData.projectName}\n✅ Use hashtag ${formData.campaignHashtag}\n✅ Include link ${formData.projectLink}\n✅ Connect wallet to claim\n\n**Campaign Period:** ${formData.startDate} - ${formData.endDate}\n\nLet's make some noise! 📢`,
    
    banner: `🌟 TWEET2EARN CAMPAIGN 🌟\n${formData.projectName} | ${formData.totalRewards} SOL Rewards\n${formData.campaignHashtag} | ${formData.startDate} - ${formData.endDate}`
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    // Could add a toast notification here
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <button
          onClick={onCancel}
          className="p-2 rounded-lg border border-white/20 text-text-secondary hover:text-text-primary hover:border-white/40 transition-colors"
        >
          <ArrowLeft className="h-5 w-5" />
        </button>
        <div>
          <h1 className="text-2xl font-semibold text-text-primary">
            {campaign ? 'Edit Campaign' : 'Create New Campaign'}
          </h1>
          <p className="text-text-secondary">
            Set up your Twitter engagement campaign with automated reward distribution
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Form */}
        <div className="lg:col-span-2">
          <form onSubmit={handleSubmit} className="glass-effect rounded-lg border border-white/10 p-6 space-y-6">
            {/* Project Information */}
            <div>
              <h3 className="text-lg font-medium text-text-primary mb-4 flex items-center gap-2">
                <Hash className="h-5 w-5 text-accent" />
                Project Information
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-text-secondary mb-2">
                    Project Name *
                  </label>
                  <input
                    type="text"
                    name="projectName"
                    value={formData.projectName}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 bg-white/5 border border-white/20 rounded-lg text-text-primary placeholder:text-text-secondary focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
                    placeholder="e.g., SolarFlare Token"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-text-secondary mb-2">
                    Twitter Handle
                  </label>
                  <input
                    type="text"
                    name="twitterHandle"
                    value={formData.twitterHandle}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 bg-white/5 border border-white/20 rounded-lg text-text-primary placeholder:text-text-secondary focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
                    placeholder="@YourProject"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-text-secondary mb-2">
                    Campaign Hashtag *
                  </label>
                  <input
                    type="text"
                    name="campaignHashtag"
                    value={formData.campaignHashtag}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 bg-white/5 border border-white/20 rounded-lg text-text-primary placeholder:text-text-secondary focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
                    placeholder="#YourProjectTag"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-text-secondary mb-2">
                    Project Link *
                  </label>
                  <input
                    type="url"
                    name="projectLink"
                    value={formData.projectLink}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 bg-white/5 border border-white/20 rounded-lg text-text-primary placeholder:text-text-secondary focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
                    placeholder="https://yourproject.com"
                    required
                  />
                </div>
              </div>
            </div>

            {/* Campaign Period */}
            <div>
              <h3 className="text-lg font-medium text-text-primary mb-4 flex items-center gap-2">
                <Calendar className="h-5 w-5 text-primary" />
                Campaign Period
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-text-secondary mb-2">
                    Start Date *
                  </label>
                  <input
                    type="date"
                    name="startDate"
                    value={formData.startDate}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 bg-white/5 border border-white/20 rounded-lg text-text-primary focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-text-secondary mb-2">
                    End Date *
                  </label>
                  <input
                    type="date"
                    name="endDate"
                    value={formData.endDate}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 bg-white/5 border border-white/20 rounded-lg text-text-primary focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
                    required
                  />
                </div>
              </div>
            </div>

            {/* Reward Structure */}
            <div>
              <h3 className="text-lg font-medium text-text-primary mb-4 flex items-center gap-2">
                <DollarSign className="h-5 w-5 text-success" />
                Reward Structure
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div>
                  <label className="block text-sm font-medium text-text-secondary mb-2">
                    Total Pool (SOL) *
                  </label>
                  <input
                    type="number"
                    name="totalRewards"
                    value={formData.totalRewards}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 bg-white/5 border border-white/20 rounded-lg text-text-primary placeholder:text-text-secondary focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
                    placeholder="100"
                    min="0"
                    step="0.1"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-text-secondary mb-2">
                    Tier 1 (SOL) *
                  </label>
                  <input
                    type="number"
                    name="tier1Reward"
                    value={formData.tier1Reward}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 bg-white/5 border border-white/20 rounded-lg text-text-primary placeholder:text-text-secondary focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
                    placeholder="10"
                    min="0"
                    step="0.1"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-text-secondary mb-2">
                    Tier 2 (SOL) *
                  </label>
                  <input
                    type="number"
                    name="tier2Reward"
                    value={formData.tier2Reward}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 bg-white/5 border border-white/20 rounded-lg text-text-primary placeholder:text-text-secondary focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
                    placeholder="5"
                    min="0"
                    step="0.1"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-text-secondary mb-2">
                    Tier 3 (SOL) *
                  </label>
                  <input
                    type="number"
                    name="tier3Reward"
                    value={formData.tier3Reward}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 bg-white/5 border border-white/20 rounded-lg text-text-primary placeholder:text-text-secondary focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
                    placeholder="2"
                    min="0"
                    step="0.1"
                    required
                  />
                </div>
              </div>
            </div>

            {/* Form Actions */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4 border-t border-white/10">
              <button
                type="submit"
                className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-accent to-primary text-white rounded-lg hover:opacity-90 transition-opacity"
              >
                <Save className="h-5 w-5" />
                {campaign ? 'Update Campaign' : 'Create Campaign'}
              </button>
              <button
                type="button"
                onClick={() => setShowMarketing(!showMarketing)}
                className="flex items-center justify-center gap-2 px-6 py-3 border border-white/20 text-text-primary rounded-lg hover:bg-white/5 transition-colors"
              >
                <Download className="h-5 w-5" />
                Marketing Assets
              </button>
            </div>
          </form>
        </div>

        {/* Marketing Assets Sidebar */}
        <div className="space-y-4">
          <div className="glass-effect rounded-lg border border-white/10 p-6">
            <h3 className="text-lg font-medium text-text-primary mb-4">Campaign Preview</h3>
            
            {formData.projectName && (
              <div className="space-y-4">
                <div className="p-4 bg-white/5 rounded-lg border border-white/10">
                  <h4 className="font-medium text-text-primary mb-2">{formData.projectName}</h4>
                  <div className="text-sm text-text-secondary space-y-1">
                    <p>Hashtag: {formData.campaignHashtag || 'Not set'}</p>
                    <p>Pool: {formData.totalRewards || '0'} SOL</p>
                    <p>Duration: {formData.startDate && formData.endDate ? 
                      `${Math.ceil((new Date(formData.endDate) - new Date(formData.startDate)) / (1000 * 60 * 60 * 24))} days` : 
                      'Not set'
                    }</p>
                  </div>
                </div>

                <div className="text-xs text-text-secondary space-y-2">
                  <div className="flex justify-between">
                    <span>Tier 1:</span>
                    <span>{formData.tier1Reward || '0'} SOL</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Tier 2:</span>
                    <span>{formData.tier2Reward || '0'} SOL</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Tier 3:</span>
                    <span>{formData.tier3Reward || '0'} SOL</span>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Marketing Assets */}
          {showMarketing && formData.projectName && (
            <div className="glass-effect rounded-lg border border-white/10 p-6">
              <h3 className="text-lg font-medium text-text-primary mb-4">Marketing Assets</h3>
              
              <div className="space-y-4">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="text-sm font-medium text-text-primary">Promotional Tweet</h4>
                    <button
                      onClick={() => copyToClipboard(marketingAssets.tweet)}
                      className="p-1 text-text-secondary hover:text-accent transition-colors"
                    >
                      <Copy className="h-4 w-4" />
                    </button>
                  </div>
                  <div className="p-3 bg-white/5 rounded-lg text-xs text-text-secondary max-h-32 overflow-y-auto">
                    {marketingAssets.tweet}
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="text-sm font-medium text-text-primary">Discord Announcement</h4>
                    <button
                      onClick={() => copyToClipboard(marketingAssets.discord)}
                      className="p-1 text-text-secondary hover:text-accent transition-colors"
                    >
                      <Copy className="h-4 w-4" />
                    </button>
                  </div>
                  <div className="p-3 bg-white/5 rounded-lg text-xs text-text-secondary max-h-32 overflow-y-auto">
                    {marketingAssets.discord}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}