import React from 'react';
import { Check, Star, Crown, Gem } from 'lucide-react';
import TipButton from './TipButton';

const TierCard = ({ tier, isActive, isNext, userTotal }) => {
  const icons = {
    1: Star,
    2: Crown,
    3: Gem
  };
  
  const Icon = icons[tier.level] || Star;
  const progress = Math.min((userTotal / tier.minAmount) * 100, 100);

  return (
    <div className={`glass-card rounded-lg p-6 border-2 transition-all duration-300 ${
      isActive 
        ? 'border-green-400/50 bg-green-500/10' 
        : isNext 
        ? 'border-blue-400/50 bg-blue-500/10' 
        : 'border-white/20'
    }`}>
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
            isActive ? 'bg-green-500' : 'bg-white/20'
          }`}>
            {isActive ? (
              <Check className="w-6 h-6 text-white" />
            ) : (
              <Icon className="w-6 h-6 text-white" />
            )}
          </div>
          <div>
            <h3 className="text-lg font-semibold text-white">
              Level {tier.level}
            </h3>
            <p className="text-white/70">${tier.minAmount} minimum</p>
          </div>
        </div>
        
        {isActive && (
          <span className="px-3 py-1 bg-green-500 text-white text-sm font-medium rounded-full">
            Unlocked
          </span>
        )}
      </div>

      <p className="text-white/90 mb-4">{tier.rewardDescription}</p>

      {!isActive && (
        <div className="mb-4">
          <div className="flex justify-between text-sm text-white/70 mb-2">
            <span>Progress</span>
            <span>${userTotal} / ${tier.minAmount}</span>
          </div>
          <div className="w-full bg-white/20 rounded-full h-2">
            <div 
              className="bg-gradient-to-r from-blue-400 to-purple-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      )}

      {isNext && (
        <TipButton
          variant="primary"
          className="w-full"
          onClick={() => setTipModal({ isOpen: true, selectedTier: tier })}
        >
          Unlock This Tier
        </TipButton>
      )}
    </div>
  );
};

export default TierCard;