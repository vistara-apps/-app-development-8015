import React, { useState } from 'react';
import { Lock, Unlock, Play, Download } from 'lucide-react';
import TipButton from './TipButton';
import { usePaymentContext } from '../hooks/usePaymentContext';

const ContentCard = ({ content, variant, userTotal }) => {
  const [paid, setPaid] = useState(false);
  const { createSession } = usePaymentContext();
  const isLocked = variant === 'locked';
  const remaining = Math.max(content.unlockAmount - userTotal, 0);

  const handlePayment = async () => {
    try {
      await createSession(remaining);
      setPaid(true);
    } catch (error) {
      console.error('Payment failed:', error);
    }
  };

  const canAccess = !isLocked || paid;

  return (
    <div className={`glass-card rounded-lg p-6 ${
      isLocked ? 'opacity-75' : ''
    }`}>
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <div className="flex items-center space-x-2 mb-2">
            {isLocked ? (
              <Lock className="w-5 h-5 text-red-400" />
            ) : (
              <Unlock className="w-5 h-5 text-green-400" />
            )}
            <h3 className="text-lg font-semibold text-white">
              {content.title}
            </h3>
          </div>
          <p className="text-white/80 text-sm mb-3">{content.description}</p>
          
          {isLocked && (
            <div className="text-sm text-white/70">
              Unlock with ${content.unlockAmount} in total tips
              {remaining > 0 && (
                <span className="text-yellow-400 ml-1">
                  (${remaining} more needed)
                </span>
              )}
            </div>
          )}
        </div>
      </div>

      {canAccess ? (
        <div className="flex space-x-3">
          <button className="flex-1 flex items-center justify-center space-x-2 py-3 px-4 bg-green-500 hover:bg-green-600 text-white rounded-lg transition-colors">
            <Play className="w-4 h-4" />
            <span>View Content</span>
          </button>
          <button className="flex items-center justify-center py-3 px-4 bg-white/20 hover:bg-white/30 text-white rounded-lg transition-colors">
            <Download className="w-4 h-4" />
          </button>
        </div>
      ) : (
        <TipButton
          variant="primary"
          className="w-full"
          onClick={handlePayment}
        >
          {remaining > 0 ? `Pay $${remaining} to Unlock` : 'Unlock Content'}
        </TipButton>
      )}
    </div>
  );
};

export default ContentCard;