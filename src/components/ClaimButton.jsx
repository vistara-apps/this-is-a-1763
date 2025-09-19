import React, { useState } from 'react';
import { Coins, Check, Loader } from 'lucide-react';
import { useWallet, useConnection } from '@solana/wallet-adapter-react';
import { PublicKey, SystemProgram, Transaction } from '@solana/web3.js';

export function ClaimButton({ participantId, rewardAmount, disabled = false }) {
  const [claimed, setClaimed] = useState(false);
  const [claiming, setClaiming] = useState(false);
  const { publicKey, signTransaction, connected } = useWallet();
  const { connection } = useConnection();

  const handleClaim = async () => {
    if (disabled || claimed || claiming || !connected || !publicKey) return;

    setClaiming(true);
    try {
      // In a real app, this would process the SOL reward claim
      // For demo purposes, we'll simulate signature verification for claim eligibility
      
      // Create a simple transaction for signature verification
      const transaction = new Transaction().add(
        SystemProgram.transfer({
          fromPubkey: publicKey,
          toPubkey: publicKey, // Self-transfer for demo
          lamports: 0, // No actual transfer, just signature verification
        })
      );

      const { blockhash } = await connection.getLatestBlockhash();
      transaction.recentBlockhash = blockhash;
      transaction.feePayer = publicKey;

      // Sign the transaction to verify wallet ownership
      const signedTransaction = await signTransaction(transaction);
      
      // Simulate claim processing with backend
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      setClaimed(true);
      console.log('Claim successful for participant:', participantId);
      // Here you would typically update the backend and app state
    } catch (error) {
      console.error('Claim failed:', error);
      // Handle error (show toast, etc.)
    } finally {
      setClaiming(false);
    }
  };

  if (claimed) {
    return (
      <button
        disabled
        className="flex items-center gap-2 px-4 py-2 bg-success/20 border border-success/30 text-success rounded-lg"
      >
        <Check className="h-4 w-4" />
        Claimed
      </button>
    );
  }

  if (disabled || !connected) {
    return (
      <button
        disabled
        className="flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/20 text-text-secondary rounded-lg cursor-not-allowed"
      >
        <Coins className="h-4 w-4" />
        {!connected ? 'Connect Wallet' : 'No Reward'}
      </button>
    );
  }

  return (
    <button
      onClick={handleClaim}
      disabled={claiming}
      className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-accent to-primary text-white rounded-lg hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
    >
      {claiming ? (
        <>
          <Loader className="h-4 w-4 animate-spin" />
          Claiming...
        </>
      ) : (
        <>
          <Coins className="h-4 w-4" />
          Claim {rewardAmount} SOL
        </>
      )}
    </button>
  );
}