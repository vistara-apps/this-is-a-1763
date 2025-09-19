import React, { useState } from 'react';
import { AppShell } from './components/AppShell';
import { Dashboard } from './components/Dashboard';
import { CampaignSetup } from './components/CampaignSetup';
import { Leaderboard } from './components/Leaderboard';
import { TweetMonitor } from './components/TweetMonitor';
import { AppProvider } from './context/AppContext';
import { SolanaWalletProvider } from './context/WalletContext';
import { AuthProvider } from './context/AuthContext';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard />;
      case 'campaigns':
        return <CampaignSetup />;
      case 'leaderboard':
        return <Leaderboard />;
      case 'tweets':
        return <TweetMonitor />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <SolanaWalletProvider>
      <AuthProvider>
        <AppProvider>
          <AppShell activeTab={activeTab} onTabChange={setActiveTab}>
            {renderContent()}
          </AppShell>
        </AppProvider>
      </AuthProvider>
    </SolanaWalletProvider>
  );
}

export default App;