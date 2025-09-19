import React, { useState } from 'react';
import { CampaignSetupForm } from './CampaignSetupForm';
import { Plus, Settings, Eye, Trash2, Play, Pause } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useAuth, withAdminAuth } from '../context/AuthContext';

function CampaignSetupComponent() {
  const { campaigns, dispatch } = useApp();
  const { canPerformAction } = useAuth();
  const [showForm, setShowForm] = useState(false);
  const [editingCampaign, setEditingCampaign] = useState(null);

  const handleCreateCampaign = () => {
    if (!canPerformAction('create_campaign')) {
      alert('You need admin privileges to create campaigns');
      return;
    }
    setEditingCampaign(null);
    setShowForm(true);
  };

  const handleEditCampaign = (campaign) => {
    setEditingCampaign(campaign);
    setShowForm(true);
  };

  const handleSaveCampaign = (campaignData) => {
    if (editingCampaign) {
      dispatch({
        type: 'UPDATE_CAMPAIGN',
        payload: { ...campaignData, projectId: editingCampaign.projectId }
      });
    } else {
      const newCampaign = {
        ...campaignData,
        projectId: Date.now().toString(),
        creationDate: new Date().toISOString().split('T')[0],
        status: 'active',
        participantCount: 0
      };
      dispatch({
        type: 'ADD_CAMPAIGN',
        payload: newCampaign
      });
    }
    setShowForm(false);
    setEditingCampaign(null);
  };

  const toggleCampaignStatus = (campaignId) => {
    const campaign = campaigns.find(c => c.projectId === campaignId);
    if (campaign) {
      dispatch({
        type: 'UPDATE_CAMPAIGN',
        payload: {
          ...campaign,
          status: campaign.status === 'active' ? 'paused' : 'active'
        }
      });
    }
  };

  if (showForm) {
    return (
      <CampaignSetupForm
        campaign={editingCampaign}
        onSave={handleSaveCampaign}
        onCancel={() => {
          setShowForm(false);
          setEditingCampaign(null);
        }}
      />
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-text-primary">Campaign Management</h1>
          <p className="text-text-secondary mt-1">
            Create and manage your Twitter engagement campaigns
          </p>
        </div>
        <button
          onClick={handleCreateCampaign}
          className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-accent to-primary text-white rounded-lg hover:opacity-90 transition-opacity"
        >
          <Plus className="h-5 w-5" />
          New Campaign
        </button>
      </div>

      {/* Campaigns List */}
      <div className="space-y-4">
        {campaigns.length === 0 ? (
          <div className="glass-effect rounded-lg border border-white/10 p-12 text-center">
            <div className="mx-auto w-12 h-12 bg-gradient-to-r from-accent to-primary rounded-lg flex items-center justify-center mb-4">
              <Settings className="h-6 w-6 text-white" />
            </div>
            <h3 className="text-lg font-medium text-text-primary mb-2">No campaigns yet</h3>
            <p className="text-text-secondary mb-6">
              Create your first campaign to start engaging your community
            </p>
            <button
              onClick={handleCreateCampaign}
              className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-accent to-primary text-white rounded-lg hover:opacity-90 transition-opacity"
            >
              <Plus className="h-4 w-4" />
              Create Campaign
            </button>
          </div>
        ) : (
          campaigns.map((campaign) => (
            <div key={campaign.projectId} className="glass-effect rounded-lg border border-white/10 p-6">
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-lg font-medium text-text-primary">
                      {campaign.projectName}
                    </h3>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      campaign.status === 'active' 
                        ? 'bg-success/20 text-success border border-success/30' 
                        : 'bg-warning/20 text-warning border border-warning/30'
                    }`}>
                      {campaign.status}
                    </span>
                  </div>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
                    <div>
                      <span className="text-text-secondary">Hashtag:</span>
                      <p className="text-text-primary font-medium">{campaign.campaignHashtag}</p>
                    </div>
                    <div>
                      <span className="text-text-secondary">Participants:</span>
                      <p className="text-text-primary font-medium">{campaign.participantCount}</p>
                    </div>
                    <div>
                      <span className="text-text-secondary">Reward Pool:</span>
                      <p className="text-text-primary font-medium">{campaign.totalRewards} SOL</p>
                    </div>
                    <div>
                      <span className="text-text-secondary">Ends:</span>
                      <p className="text-text-primary font-medium">
                        {new Date(campaign.endDate).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => toggleCampaignStatus(campaign.projectId)}
                    className={`p-2 rounded-lg border transition-colors ${
                      campaign.status === 'active'
                        ? 'border-warning/30 bg-warning/10 text-warning hover:bg-warning/20'
                        : 'border-success/30 bg-success/10 text-success hover:bg-success/20'
                    }`}
                    title={campaign.status === 'active' ? 'Pause Campaign' : 'Resume Campaign'}
                  >
                    {campaign.status === 'active' ? (
                      <Pause className="h-4 w-4" />
                    ) : (
                      <Play className="h-4 w-4" />
                    )}
                  </button>
                  
                  <button
                    onClick={() => handleEditCampaign(campaign)}
                    className="p-2 rounded-lg border border-primary/30 bg-primary/10 text-primary hover:bg-primary/20 transition-colors"
                    title="Edit Campaign"
                  >
                    <Settings className="h-4 w-4" />
                  </button>
                  
                  <button
                    className="p-2 rounded-lg border border-accent/30 bg-accent/10 text-accent hover:bg-accent/20 transition-colors"
                    title="View Details"
                  >
                    <Eye className="h-4 w-4" />
                  </button>
                  
                  <button
                    className="p-2 rounded-lg border border-red-500/30 bg-red-500/10 text-red-400 hover:bg-red-500/20 transition-colors"
                    title="Delete Campaign"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

// Export with admin protection
export const CampaignSetup = withAdminAuth(CampaignSetupComponent);