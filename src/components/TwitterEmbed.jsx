import React from 'react';
import { Twitter, Heart, MessageCircle, Repeat, ExternalLink } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

export function TwitterEmbed({ tweet, campaign, variant = 'default' }) {
  const formatTime = (timestamp) => {
    return formatDistanceToNow(new Date(timestamp), { addSuffix: true });
  };

  return (
    <div className="bg-white/5 border border-white/10 rounded-lg p-4 hover:bg-white/10 transition-colors">
      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-accent to-primary rounded-full flex items-center justify-center">
            <Twitter className="h-5 w-5 text-white" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-medium text-text-primary">{tweet.authorUsername}</span>
              <span className="text-text-secondary">•</span>
              <span className="text-sm text-text-secondary">{formatTime(tweet.tweetTimestamp)}</span>
            </div>
            {campaign && (
              <div className="text-xs text-accent">{campaign.campaignHashtag}</div>
            )}
          </div>
        </div>
        
        <button className="p-2 text-text-secondary hover:text-accent transition-colors">
          <ExternalLink className="h-4 w-4" />
        </button>
      </div>

      {/* Tweet Content */}
      <div className="mb-4">
        <p className="text-text-primary leading-relaxed">{tweet.tweetText}</p>
      </div>

      {/* Engagement Stats */}
      <div className="flex items-center gap-6 text-sm text-text-secondary">
        <div className="flex items-center gap-1">
          <Heart className="h-4 w-4" />
          <span>{tweet.engagement.likes}</span>
        </div>
        <div className="flex items-center gap-1">
          <Repeat className="h-4 w-4" />
          <span>{tweet.engagement.retweets}</span>
        </div>
        <div className="flex items-center gap-1">
          <MessageCircle className="h-4 w-4" />
          <span>{tweet.engagement.replies}</span>
        </div>
      </div>
    </div>
  );
}