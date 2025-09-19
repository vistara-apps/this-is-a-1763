// Solana blockchain integration service
import { Connection, PublicKey, clusterApiUrl } from '@solana/web3.js';

class SolanaService {
  constructor() {
    this.connection = new Connection(
      process.env.SOLANA_RPC_URL || clusterApiUrl('devnet'),
      'confirmed'
    );
  }

  /**
   * Validate wallet address format
   * @param {string} walletAddress - Solana wallet address
   * @returns {boolean} Whether address is valid
   */
  isValidWalletAddress(walletAddress) {
    try {
      new PublicKey(walletAddress);
      return true;
    } catch {
      return false;
    }
  }

  /**
   * Check if wallet has any transaction activity during campaign period
   * @param {string} walletAddress - Solana wallet address
   * @param {string} startTime - Campaign start time (ISO string)
   * @param {string} endTime - Campaign end time (ISO string)
   * @returns {Promise<Object>} Validation result
   */
  async validateWalletActivity(walletAddress, startTime, endTime) {
    try {
      if (!this.isValidWalletAddress(walletAddress)) {
        return {
          isValid: false,
          reason: 'Invalid wallet address format',
          transactions: []
        };
      }

      const publicKey = new PublicKey(walletAddress);
      const startTimestamp = new Date(startTime).getTime() / 1000;
      const endTimestamp = new Date(endTime).getTime() / 1000;

      // Get recent transaction signatures
      const signatures = await this.connection.getSignaturesForAddress(
        publicKey,
        {
          limit: 100
        }
      );

      // Filter transactions within campaign period
      const campaignTransactions = signatures.filter(sig => {
        return sig.blockTime && 
               sig.blockTime >= startTimestamp && 
               sig.blockTime <= endTimestamp;
      });

      // For demo purposes, consider any transaction activity as valid
      // In a real implementation, you might check for specific token purchases
      const hasActivity = campaignTransactions.length > 0;

      return {
        isValid: hasActivity,
        reason: hasActivity ? 'Wallet has transaction activity during campaign' : 'No transaction activity found',
        transactions: campaignTransactions.slice(0, 5), // Return first 5 transactions
        activityCount: campaignTransactions.length
      };

    } catch (error) {
      console.error('Error validating wallet activity:', error);
      return {
        isValid: false,
        reason: 'Error fetching wallet data',
        transactions: [],
        error: error.message
      };
    }
  }

  /**
   * Check for specific token purchases (mock implementation)
   * @param {string} walletAddress - Solana wallet address
   * @param {string} tokenMint - Token mint address to check for
   * @param {string} startTime - Campaign start time
   * @param {string} endTime - Campaign end time
   * @returns {Promise<Object>} Purchase validation result
   */
  async validateTokenPurchase(walletAddress, tokenMint, startTime, endTime) {
    // Mock implementation for token purchase validation
    // In a real app, you would parse transaction data to find token purchases
    
    const activityResult = await this.validateWalletActivity(walletAddress, startTime, endTime);
    
    if (!activityResult.isValid) {
      return {
        isValid: false,
        reason: 'No wallet activity during campaign period',
        purchases: []
      };
    }

    // Simulate token purchase detection
    const mockPurchases = activityResult.transactions.map((tx, index) => ({
      signature: tx.signature,
      blockTime: tx.blockTime,
      tokenAmount: Math.random() * 1000, // Mock token amount
      solAmount: Math.random() * 5, // Mock SOL spent
      isVerified: true
    }));

    return {
      isValid: mockPurchases.length > 0,
      reason: mockPurchases.length > 0 ? 'Token purchases found' : 'No token purchases found',
      purchases: mockPurchases
    };
  }

  /**
   * Get wallet balance
   * @param {string} walletAddress - Solana wallet address
   * @returns {Promise<number>} Wallet balance in SOL
   */
  async getWalletBalance(walletAddress) {
    try {
      if (!this.isValidWalletAddress(walletAddress)) {
        throw new Error('Invalid wallet address');
      }

      const publicKey = new PublicKey(walletAddress);
      const balance = await this.connection.getBalance(publicKey);
      return balance / 1e9; // Convert lamports to SOL
    } catch (error) {
      console.error('Error fetching wallet balance:', error);
      return 0;
    }
  }

  /**
   * Process reward distribution (mock implementation)
   * @param {string} recipientAddress - Recipient wallet address
   * @param {number} amount - Amount of SOL to distribute
   * @returns {Promise<Object>} Transaction result
   */
  async distributeReward(recipientAddress, amount) {
    // Mock implementation for reward distribution
    // In a real app, this would create and send a transaction
    
    try {
      if (!this.isValidWalletAddress(recipientAddress)) {
        throw new Error('Invalid recipient address');
      }

      // Simulate transaction processing time
      await new Promise(resolve => setTimeout(resolve, 2000));

      // Mock successful transaction
      const mockTransaction = {
        signature: `mock_tx_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
        blockTime: Math.floor(Date.now() / 1000),
        amount: amount,
        recipient: recipientAddress,
        status: 'confirmed'
      };

      return {
        success: true,
        transaction: mockTransaction,
        message: `Successfully distributed ${amount} SOL to ${recipientAddress}`
      };

    } catch (error) {
      return {
        success: false,
        error: error.message,
        message: 'Failed to distribute reward'
      };
    }
  }

  /**
   * Verify transaction signature
   * @param {string} signature - Transaction signature to verify
   * @returns {Promise<Object>} Verification result
   */
  async verifyTransaction(signature) {
    try {
      const transaction = await this.connection.getTransaction(signature);
      
      if (!transaction) {
        return {
          isValid: false,
          reason: 'Transaction not found'
        };
      }

      return {
        isValid: true,
        transaction: transaction,
        blockTime: transaction.blockTime,
        slot: transaction.slot
      };

    } catch (error) {
      return {
        isValid: false,
        reason: 'Error verifying transaction',
        error: error.message
      };
    }
  }
}

// Singleton instance
export const solanaService = new SolanaService();

// Export for testing
export { SolanaService };