-- Tweet2Earn Maestro Database Schema
-- This schema defines the data model for the Tweet2Earn platform

-- Projects table - stores campaign information
CREATE TABLE projects (
    project_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    project_name VARCHAR(255) NOT NULL,
    twitter_handle VARCHAR(255),
    campaign_hashtag VARCHAR(255) NOT NULL,
    project_link TEXT NOT NULL,
    start_date TIMESTAMP WITH TIME ZONE NOT NULL,
    end_date TIMESTAMP WITH TIME ZONE NOT NULL,
    reward_token VARCHAR(10) DEFAULT 'SOL',
    reward_amount_tier1 DECIMAL(10, 4) NOT NULL,
    reward_amount_tier2 DECIMAL(10, 4) NOT NULL,
    reward_amount_tier3 DECIMAL(10, 4) NOT NULL,
    total_rewards DECIMAL(10, 4) NOT NULL,
    status VARCHAR(20) DEFAULT 'active' CHECK (status IN ('active', 'paused', 'completed', 'cancelled')),
    creation_date TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    created_by VARCHAR(255),
    
    -- Indexes
    CONSTRAINT unique_hashtag_per_period UNIQUE (campaign_hashtag, start_date, end_date)
);

-- Tweets table - stores tracked tweets
CREATE TABLE tweets (
    tweet_id VARCHAR(255) PRIMARY KEY,
    project_id UUID NOT NULL REFERENCES projects(project_id) ON DELETE CASCADE,
    twitter_user_id VARCHAR(255) NOT NULL,
    author_username VARCHAR(255) NOT NULL,
    tweet_text TEXT NOT NULL,
    tweet_timestamp TIMESTAMP WITH TIME ZONE NOT NULL,
    is_verified BOOLEAN DEFAULT FALSE,
    on_chain_proof_present BOOLEAN DEFAULT FALSE,
    mapped_wallet_id VARCHAR(255),
    engagement_likes INTEGER DEFAULT 0,
    engagement_retweets INTEGER DEFAULT 0,
    engagement_replies INTEGER DEFAULT 0,
    engagement_quotes INTEGER DEFAULT 0,
    points INTEGER DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    
    -- Indexes
    INDEX idx_tweets_project_id (project_id),
    INDEX idx_tweets_twitter_user_id (twitter_user_id),
    INDEX idx_tweets_timestamp (tweet_timestamp),
    INDEX idx_tweets_verified (is_verified, on_chain_proof_present)
);

-- Participants table - stores campaign participants
CREATE TABLE participants (
    participant_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    project_id UUID NOT NULL REFERENCES projects(project_id) ON DELETE CASCADE,
    twitter_user_id VARCHAR(255) NOT NULL,
    twitter_username VARCHAR(255) NOT NULL,
    primary_wallet_address VARCHAR(255) NOT NULL,
    total_points INTEGER DEFAULT 0,
    tweet_count INTEGER DEFAULT 0,
    last_active_date TIMESTAMP WITH TIME ZONE,
    rank_position INTEGER,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    
    -- Constraints
    UNIQUE (project_id, twitter_user_id),
    
    -- Indexes
    INDEX idx_participants_project_id (project_id),
    INDEX idx_participants_wallet (primary_wallet_address),
    INDEX idx_participants_points (project_id, total_points DESC),
    INDEX idx_participants_rank (project_id, rank_position)
);

-- Wallet transactions table - stores blockchain transaction data
CREATE TABLE wallet_transactions (
    transaction_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    transaction_hash VARCHAR(255) UNIQUE NOT NULL,
    from_address VARCHAR(255) NOT NULL,
    to_address VARCHAR(255) NOT NULL,
    amount_lamports BIGINT NOT NULL,
    amount_sol DECIMAL(18, 9) NOT NULL,
    transaction_timestamp TIMESTAMP WITH TIME ZONE NOT NULL,
    block_number BIGINT,
    slot_number BIGINT,
    transaction_type VARCHAR(50) DEFAULT 'transfer',
    status VARCHAR(20) DEFAULT 'confirmed' CHECK (status IN ('pending', 'confirmed', 'failed')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    
    -- Indexes
    INDEX idx_wallet_transactions_hash (transaction_hash),
    INDEX idx_wallet_transactions_addresses (from_address, to_address),
    INDEX idx_wallet_transactions_timestamp (transaction_timestamp)
);

-- Claims table - stores reward claim information
CREATE TABLE claims (
    claim_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    participant_id UUID NOT NULL REFERENCES participants(participant_id) ON DELETE CASCADE,
    project_id UUID NOT NULL REFERENCES projects(project_id) ON DELETE CASCADE,
    claimed_amount DECIMAL(10, 4) NOT NULL,
    claim_timestamp TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    transaction_hash VARCHAR(255),
    transaction_status VARCHAR(20) DEFAULT 'pending' CHECK (transaction_status IN ('pending', 'confirmed', 'failed')),
    rank_at_claim INTEGER NOT NULL,
    wallet_address VARCHAR(255) NOT NULL,
    signature_verified BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    
    -- Constraints
    UNIQUE (participant_id, project_id), -- One claim per participant per project
    
    -- Indexes
    INDEX idx_claims_participant (participant_id),
    INDEX idx_claims_project (project_id),
    INDEX idx_claims_status (transaction_status),
    INDEX idx_claims_timestamp (claim_timestamp)
);

-- Campaign statistics view
CREATE VIEW campaign_stats AS
SELECT 
    p.project_id,
    p.project_name,
    p.campaign_hashtag,
    p.status,
    COUNT(DISTINCT t.tweet_id) as total_tweets,
    COUNT(DISTINCT CASE WHEN t.is_verified THEN t.tweet_id END) as verified_tweets,
    COUNT(DISTINCT CASE WHEN t.on_chain_proof_present THEN t.tweet_id END) as blockchain_verified_tweets,
    COUNT(DISTINCT part.participant_id) as total_participants,
    COALESCE(SUM(t.engagement_likes + t.engagement_retweets + t.engagement_replies), 0) as total_engagement,
    COUNT(DISTINCT c.claim_id) as total_claims,
    COALESCE(SUM(c.claimed_amount), 0) as total_claimed_amount,
    p.total_rewards - COALESCE(SUM(c.claimed_amount), 0) as remaining_rewards
FROM projects p
LEFT JOIN tweets t ON p.project_id = t.project_id
LEFT JOIN participants part ON p.project_id = part.project_id
LEFT JOIN claims c ON p.project_id = c.project_id AND c.transaction_status = 'confirmed'
GROUP BY p.project_id, p.project_name, p.campaign_hashtag, p.status, p.total_rewards;

-- Leaderboard view
CREATE VIEW leaderboard AS
SELECT 
    part.participant_id,
    part.project_id,
    part.twitter_user_id,
    part.twitter_username,
    part.primary_wallet_address,
    part.total_points,
    part.tweet_count,
    part.last_active_date,
    ROW_NUMBER() OVER (PARTITION BY part.project_id ORDER BY part.total_points DESC) as current_rank,
    CASE 
        WHEN ROW_NUMBER() OVER (PARTITION BY part.project_id ORDER BY part.total_points DESC) = 1 
        THEN proj.reward_amount_tier1
        WHEN ROW_NUMBER() OVER (PARTITION BY part.project_id ORDER BY part.total_points DESC) = 2 
        THEN proj.reward_amount_tier2
        WHEN ROW_NUMBER() OVER (PARTITION BY part.project_id ORDER BY part.total_points DESC) = 3 
        THEN proj.reward_amount_tier3
        ELSE 0
    END as potential_reward,
    c.claim_id IS NOT NULL as has_claimed,
    c.claimed_amount,
    c.claim_timestamp
FROM participants part
JOIN projects proj ON part.project_id = proj.project_id
LEFT JOIN claims c ON part.participant_id = c.participant_id AND c.transaction_status = 'confirmed'
WHERE part.total_points > 0
ORDER BY part.project_id, part.total_points DESC;

-- Triggers for updating timestamps
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_tweets_updated_at BEFORE UPDATE ON tweets
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_participants_updated_at BEFORE UPDATE ON participants
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_claims_updated_at BEFORE UPDATE ON claims
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Indexes for performance
CREATE INDEX CONCURRENTLY idx_tweets_project_verified ON tweets(project_id) WHERE is_verified = true;
CREATE INDEX CONCURRENTLY idx_tweets_engagement ON tweets(engagement_likes + engagement_retweets + engagement_replies);
CREATE INDEX CONCURRENTLY idx_participants_leaderboard ON participants(project_id, total_points DESC, twitter_username);

-- Comments for documentation
COMMENT ON TABLE projects IS 'Stores campaign/project information and configuration';
COMMENT ON TABLE tweets IS 'Stores tracked tweets with engagement metrics and verification status';
COMMENT ON TABLE participants IS 'Stores campaign participants with aggregated statistics';
COMMENT ON TABLE wallet_transactions IS 'Stores blockchain transaction data for validation';
COMMENT ON TABLE claims IS 'Stores reward claim information and processing status';
COMMENT ON VIEW campaign_stats IS 'Aggregated statistics for each campaign';
COMMENT ON VIEW leaderboard IS 'Real-time leaderboard with rankings and rewards';