import React from 'react';
import { useApp } from '../../context/AppContext';
import TierCard from '../TierCard';

const TiersView = () => {
  const { creator, userCurrentTier, userTotalTipped } = useApp();

  return (
    <div className="space-y-6">
      <div className="glass-card rounded-lg p-6">
        <h2 className="text-2xl font-bold text-white mb-2">Tipping Tiers</h2>
        <p className="text-white/80 mb-4">
          Unlock exclusive rewards as you support {creator.fName}. Each tier comes with special perks!
        </p>
        
        <div className="bg-white/10 rounded-lg p-4 mb-6">
          <div className="flex justify-between items-center mb-2">
            <span className="text-white/70">Your Progress</span>
            <span className="text-white font-semibold">${userTotalTipped} total</span>
          </div>
          <div className="w-full bg-white/20 rounded-full h-2">
            <div 
              className="bg-gradient-to-r from-blue-400 to-purple-600 h-2 rounded-full transition-all duration-300"
              style={{ 
                width: `${Math.min((userTotalTipped / Math.max(...creator.tippingTiers.map(t => t.minAmount))) * 100, 100)}%` 
              }}
            />
          </div>
        </div>
      </div>

      <div className="grid gap-4">
        {creator.tippingTiers.map((tier, index) => (
          <TierCard
            key={tier.tierId}
            tier={tier}
            isActive={userCurrentTier >= tier.level}
            isNext={userCurrentTier === tier.level - 1}
            userTotal={userTotalTipped}
          />
        ))}
      </div>
    </div>
  );
};

export default TiersView;