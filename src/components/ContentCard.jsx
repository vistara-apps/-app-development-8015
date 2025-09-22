import { Lock, Unlock, Play } from 'lucide-react';
import { useState } from 'react';
import { usePaymentContext } from '../hooks/usePaymentContext';

export default function ContentCard({ content, variant = "locked", userTipTotal = 0 }) {
  const [paid, setPaid] = useState(userTipTotal >= content.unlockAmount);
  const [isLoading, setIsLoading] = useState(false);
  const { createSession } = usePaymentContext();
  
  const isUnlocked = paid || variant === "unlocked";

  const handleUnlock = async () => {
    setIsLoading(true);
    try {
      await createSession(`$${content.unlockAmount}`);
      setPaid(true);
    } catch (error) {
      console.error('Unlock failed:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className={`gradient-card rounded-lg p-4 transition-all duration-300 ${
      isUnlocked ? 'hover:scale-105' : 'opacity-75'
    }`}>
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1">
          <h3 className="text-white font-semibold">{content.title}</h3>
          <p className="text-white/80 text-sm mt-1">{content.description}</p>
        </div>
        
        {isUnlocked ? (
          <div className="flex items-center space-x-1 text-green-400">
            <Unlock className="w-4 h-4" />
            <span className="text-xs">Unlocked</span>
          </div>
        ) : (
          <div className="flex items-center space-x-1 text-white/60">
            <Lock className="w-4 h-4" />
            <span className="text-xs">${content.unlockAmount}</span>
          </div>
        )}
      </div>
      
      {isUnlocked ? (
        <button className="w-full bg-white text-primary px-4 py-2 rounded-md font-semibold hover:bg-gray-100 transition-colors flex items-center justify-center space-x-2">
          <Play className="w-4 h-4" />
          <span>View Content</span>
        </button>
      ) : (
        <button
          onClick={handleUnlock}
          disabled={isLoading}
          className="w-full bg-white/20 text-white px-4 py-2 rounded-md font-semibold hover:bg-white/30 transition-colors border border-white/30 disabled:opacity-50"
        >
          {isLoading ? 'Unlocking...' : `Unlock for $${content.unlockAmount}`}
        </button>
      )}
    </div>
  );
}