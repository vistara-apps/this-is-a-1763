import React from 'react';
import { WalletMultiButton } from '@solana/wallet-adapter-react-ui';
import { useAuth } from '../context/AuthContext';
import { 
  LayoutDashboard, 
  Settings, 
  Trophy, 
  Twitter, 
  Zap,
  Menu,
  X,
  Shield
} from 'lucide-react';
import { useState } from 'react';

const navigation = [
  { id: 'dashboard', name: 'Dashboard', icon: LayoutDashboard },
  { id: 'campaigns', name: 'Campaigns', icon: Settings },
  { id: 'leaderboard', name: 'Leaderboard', icon: Trophy },
  { id: 'tweets', name: 'Tweet Monitor', icon: Twitter },
];

export function AppShell({ children, activeTab, onTabChange }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { isAdmin, connected, getUserDisplayName, getUserRole } = useAuth();

  return (
    <div className="min-h-screen bg-background">
      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div className={`
        fixed inset-y-0 left-0 z-50 w-64 transform transition-transform duration-300 ease-in-out lg:translate-x-0
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <div className="flex h-full flex-col glass-effect border-r border-white/10">
          {/* Logo */}
          <div className="flex items-center gap-3 px-6 py-4 border-b border-white/10">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-accent to-primary">
              <Zap className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className="text-lg font-semibold gradient-text">Tweet2Earn</h1>
              <p className="text-xs text-text-secondary">Maestro</p>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 space-y-2 px-4 py-4">
            {navigation.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    onTabChange(item.id);
                    setSidebarOpen(false);
                  }}
                  className={`
                    flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-all
                    ${isActive 
                      ? 'bg-accent/20 text-accent border border-accent/30' 
                      : 'text-text-secondary hover:bg-white/5 hover:text-text-primary'
                    }
                  `}
                >
                  <Icon className="h-5 w-5" />
                  {item.name}
                </button>
              );
            })}
          </nav>

          {/* Footer */}
          <div className="border-t border-white/10 p-4">
            <div className="text-xs text-text-secondary">
              <p>v1.0.0 • Built on Solana</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="lg:pl-64">
        {/* Top header */}
        <header className="glass-effect border-b border-white/10 px-4 py-4 lg:px-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button
                onClick={() => setSidebarOpen(true)}
                className="lg:hidden rounded-lg p-2 text-text-secondary hover:bg-white/5 hover:text-text-primary"
              >
                <Menu className="h-5 w-5" />
              </button>
              <h2 className="text-xl font-semibold text-text-primary capitalize">
                {navigation.find(nav => nav.id === activeTab)?.name || 'Dashboard'}
              </h2>
            </div>
            
            <div className="flex items-center gap-4">
              {connected && (
                <div className="hidden sm:flex items-center gap-2 px-3 py-2 bg-white/5 border border-white/20 rounded-lg">
                  {isAdmin && (
                    <Shield className="h-4 w-4 text-accent" title="Admin User" />
                  )}
                  <span className="text-sm text-text-secondary">
                    {getUserRole()} • {getUserDisplayName()}
                  </span>
                </div>
              )}
              <WalletMultiButton className="!bg-gradient-to-r !from-accent !to-primary !border-none !rounded-lg !px-4 !py-2 !text-sm !font-medium hover:!opacity-90 transition-opacity" />
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="p-4 lg:p-6">
          {children}
        </main>
      </div>
    </div>
  );
}