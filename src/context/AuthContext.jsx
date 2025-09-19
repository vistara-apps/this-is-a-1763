import React, { createContext, useContext, useState, useEffect } from 'react';
import { useWallet } from '@solana/wallet-adapter-react';
import { PublicKey } from '@solana/web3.js';

const AuthContext = createContext();

// Admin wallet addresses (in a real app, this would be stored securely)
const ADMIN_WALLETS = [
  '9WzDXwBbmkg8ZTbNMqUxvQRAyrZzDsGYdLVL9zYtAWWM', // Example admin wallet 1
  '7XzC5wudjE6M5f4dY8R9jAaT2BqP3VnG4cKsS9YtBWWM', // Example admin wallet 2
  // Add more admin wallets as needed
];

export function AuthProvider({ children }) {
  const { publicKey, connected, disconnect } = useWallet();
  const [user, setUser] = useState(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // Check if connected wallet is an admin
  useEffect(() => {
    if (connected && publicKey) {
      const walletAddress = publicKey.toBase58();
      const adminStatus = ADMIN_WALLETS.includes(walletAddress);
      
      setUser({
        walletAddress,
        publicKey,
        connectedAt: new Date().toISOString()
      });
      
      setIsAdmin(adminStatus);
      
      console.log(`User connected: ${walletAddress}, Admin: ${adminStatus}`);
    } else {
      setUser(null);
      setIsAdmin(false);
    }
  }, [connected, publicKey]);

  /**
   * Sign a message to verify wallet ownership
   * @param {string} message - Message to sign
   * @returns {Promise<Object>} Signature result
   */
  const signMessage = async (message) => {
    if (!connected || !publicKey) {
      throw new Error('Wallet not connected');
    }

    setIsLoading(true);
    try {
      // In a real implementation, you would use the wallet's signMessage method
      // For demo purposes, we'll simulate this
      const signature = `mock_signature_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
      
      return {
        signature,
        publicKey: publicKey.toBase58(),
        message,
        timestamp: new Date().toISOString()
      };
    } catch (error) {
      console.error('Error signing message:', error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  /**
   * Authenticate user for admin actions
   * @returns {Promise<boolean>} Authentication result
   */
  const authenticateAdmin = async () => {
    if (!isAdmin) {
      throw new Error('Not authorized as admin');
    }

    try {
      setIsLoading(true);
      
      // Sign authentication message
      const authMessage = `Authenticate as admin for Tweet2Earn Maestro at ${new Date().toISOString()}`;
      const signResult = await signMessage(authMessage);
      
      // In a real app, you would verify this signature on the backend
      console.log('Admin authentication successful:', signResult);
      
      return true;
    } catch (error) {
      console.error('Admin authentication failed:', error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  /**
   * Logout user
   */
  const logout = async () => {
    try {
      await disconnect();
      setUser(null);
      setIsAdmin(false);
    } catch (error) {
      console.error('Error during logout:', error);
    }
  };

  /**
   * Check if user can perform admin actions
   * @param {string} action - Action to check
   * @returns {boolean} Whether user can perform action
   */
  const canPerformAction = (action) => {
    if (!connected || !user) return false;

    const adminActions = [
      'create_campaign',
      'edit_campaign', 
      'delete_campaign',
      'view_analytics',
      'distribute_rewards',
      'manage_users'
    ];

    if (adminActions.includes(action)) {
      return isAdmin;
    }

    // Regular user actions
    const userActions = [
      'view_leaderboard',
      'claim_rewards',
      'view_tweets'
    ];

    return userActions.includes(action);
  };

  /**
   * Get user display name
   * @returns {string} User display name
   */
  const getUserDisplayName = () => {
    if (!user) return 'Not Connected';
    
    const address = user.walletAddress;
    return `${address.slice(0, 4)}...${address.slice(-4)}`;
  };

  /**
   * Get user role
   * @returns {string} User role
   */
  const getUserRole = () => {
    if (!connected) return 'guest';
    return isAdmin ? 'admin' : 'user';
  };

  const value = {
    // State
    user,
    isAdmin,
    isLoading,
    connected,
    
    // Actions
    signMessage,
    authenticateAdmin,
    logout,
    canPerformAction,
    
    // Helpers
    getUserDisplayName,
    getUserRole,
    
    // Wallet info
    publicKey,
    walletAddress: user?.walletAddress
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

// Higher-order component for protecting admin routes
export function withAdminAuth(Component) {
  return function AdminProtectedComponent(props) {
    const { isAdmin, connected } = useAuth();
    
    if (!connected) {
      return (
        <div className="flex items-center justify-center min-h-64">
          <div className="text-center">
            <h3 className="text-lg font-medium text-text-primary mb-2">
              Wallet Connection Required
            </h3>
            <p className="text-text-secondary">
              Please connect your wallet to access this feature.
            </p>
          </div>
        </div>
      );
    }

    if (!isAdmin) {
      return (
        <div className="flex items-center justify-center min-h-64">
          <div className="text-center">
            <h3 className="text-lg font-medium text-text-primary mb-2">
              Admin Access Required
            </h3>
            <p className="text-text-secondary">
              You need admin privileges to access this feature.
            </p>
          </div>
        </div>
      );
    }

    return <Component {...props} />;
  };
}

// Hook for admin actions with authentication
export function useAdminAction() {
  const { isAdmin, authenticateAdmin, canPerformAction } = useAuth();

  const executeAdminAction = async (action, callback) => {
    if (!canPerformAction(action)) {
      throw new Error(`Not authorized to perform action: ${action}`);
    }

    try {
      // Authenticate admin for sensitive actions
      const sensitiveActions = ['delete_campaign', 'distribute_rewards'];
      if (sensitiveActions.includes(action)) {
        await authenticateAdmin();
      }

      return await callback();
    } catch (error) {
      console.error(`Error executing admin action ${action}:`, error);
      throw error;
    }
  };

  return { executeAdminAction, canPerformAction };
}