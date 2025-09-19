import React from 'react';
import { DashboardCard } from './DashboardCard';
import { 
  TrendingUp, 
  Users, 
  Twitter, 
  Coins,
  Calendar,
  Target,
  Award,
  Activity
} from 'lucide-react';
import { useApp } from '../context/AppContext';

export function Dashboard() {
  const { campaigns, tweets, participants } = useApp();

  const activeCampaigns = campaigns.filter(c => c.status === 'active');
  const totalParticipants = campaigns.reduce((sum, c) => sum + c.participantCount, 0);
  const totalTweets = tweets.length;
  const totalRewards = campaigns.reduce((sum, c) => sum + c.totalRewards, 0);

  const stats = [
    {
      title: 'Active Campaigns',
      value: activeCampaigns.length.toString(),
      change: '+12%',
      changeType: 'positive',
      icon: Calendar,
      color: 'from-accent to-primary'
    },
    {
      title: 'Total Participants',
      value: totalParticipants.toLocaleString(),
      change: '+28%',
      changeType: 'positive',
      icon: Users,
      color: 'from-primary to-purple-500'
    },
    {
      title: 'Tracked Tweets',
      value: totalTweets.toString(),
      change: '+45%',
      changeType: 'positive',
      icon: Twitter,
      color: 'from-success to-accent'
    },
    {
      title: 'SOL Distributed',
      value: `${(totalRewards * 0.7).toFixed(1)}`,
      change: '+67%',
      changeType: 'positive',
      icon: Coins,
      color: 'from-warning to-red-500'
    }
  ];

  const recentActivity = [
    {
      id: 1,
      type: 'tweet',
      message: '@cryptohunter21 posted a verified tweet for SolarFlare Token',
      time: '2 minutes ago',
      icon: Twitter,
      color: 'text-accent'
    },
    {
      id: 2,
      type: 'claim',
      message: '5 SOL claimed by @defimaxi for #VaultToTheMoon campaign',
      time: '15 minutes ago',
      icon: Award,
      color: 'text-success'
    },
    {
      id: 3,
      type: 'campaign',
      message: 'New campaign "CryptoVault DeFi" reached 1000 participants',
      time: '1 hour ago',
      icon: Target,
      color: 'text-primary'
    },
    {
      id: 4,
      type: 'milestone',
      message: 'SolarFlare Token campaign hit 50% reward distribution',
      time: '3 hours ago',
      icon: TrendingUp,
      color: 'text-warning'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="glass-effect rounded-lg border border-white/10 p-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-semibold text-text-primary mb-2">
              Welcome to Tweet2Earn Maestro
            </h1>
            <p className="text-text-secondary">
              Amplify your project's reach with incentivized community engagement
            </p>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-success/20 border border-success/30">
            <Activity className="h-4 w-4 text-success" />
            <span className="text-sm font-medium text-success">All Systems Operational</span>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <DashboardCard key={index} variant="stats" {...stat} />
        ))}
      </div>

      {/* Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Active Campaigns */}
        <div className="glass-effect rounded-lg border border-white/10 p-6">
          <h3 className="text-lg font-semibold text-text-primary mb-4 flex items-center gap-2">
            <Calendar className="h-5 w-5 text-accent" />
            Active Campaigns
          </h3>
          <div className="space-y-4">
            {activeCampaigns.map((campaign) => (
              <div 
                key={campaign.projectId}
                className="flex items-center justify-between p-4 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 transition-colors"
              >
                <div>
                  <h4 className="font-medium text-text-primary">{campaign.projectName}</h4>
                  <p className="text-sm text-text-secondary">{campaign.campaignHashtag}</p>
                  <div className="flex items-center gap-4 mt-2 text-xs text-text-secondary">
                    <span>{campaign.participantCount} participants</span>
                    <span>{campaign.totalRewards} SOL pool</span>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-medium text-success">Active</div>
                  <div className="text-xs text-text-secondary">
                    Ends {new Date(campaign.endDate).toLocaleDateString()}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="glass-effect rounded-lg border border-white/10 p-6">
          <h3 className="text-lg font-semibold text-text-primary mb-4 flex items-center gap-2">
            <Activity className="h-5 w-5 text-accent" />
            Recent Activity
          </h3>
          <div className="space-y-4">
            {recentActivity.map((activity) => {
              const Icon = activity.icon;
              return (
                <div key={activity.id} className="flex items-start gap-3">
                  <div className={`flex-shrink-0 p-2 rounded-lg bg-white/5 ${activity.color}`}>
                    <Icon className="h-4 w-4" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-text-primary">{activity.message}</p>
                    <p className="text-xs text-text-secondary mt-1">{activity.time}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="glass-effect rounded-lg border border-white/10 p-6">
        <h3 className="text-lg font-semibold text-text-primary mb-4">Quick Actions</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <button className="flex items-center gap-3 p-4 rounded-lg border border-accent/30 bg-accent/10 hover:bg-accent/20 transition-colors text-left">
            <Calendar className="h-6 w-6 text-accent" />
            <div>
              <div className="font-medium text-text-primary">New Campaign</div>
              <div className="text-sm text-text-secondary">Create campaign</div>
            </div>
          </button>
          
          <button className="flex items-center gap-3 p-4 rounded-lg border border-primary/30 bg-primary/10 hover:bg-primary/20 transition-colors text-left">
            <Trophy className="h-6 w-6 text-primary" />
            <div>
              <div className="font-medium text-text-primary">View Leaderboard</div>
              <div className="text-sm text-text-secondary">Check rankings</div>
            </div>
          </button>
          
          <button className="flex items-center gap-3 p-4 rounded-lg border border-success/30 bg-success/10 hover:bg-success/20 transition-colors text-left">
            <Twitter className="h-6 w-6 text-success" />
            <div>
              <div className="font-medium text-text-primary">Monitor Tweets</div>
              <div className="text-sm text-text-secondary">Real-time tracking</div>
            </div>
          </button>
          
          <button className="flex items-center gap-3 p-4 rounded-lg border border-warning/30 bg-warning/10 hover:bg-warning/20 transition-colors text-left">
            <Coins className="h-6 w-6 text-warning" />
            <div>
              <div className="font-medium text-text-primary">Distribute Rewards</div>
              <div className="text-sm text-text-secondary">Process claims</div>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
}