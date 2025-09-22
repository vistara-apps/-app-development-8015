import { Crown, Star, Gift } from 'lucide-react';

export default function TierCard({ tier, isActive = false, userProgress = 0 }) {
  const icons = {
    basic: Gift,
    premium: Star,
    vip: Crown
  };
  
  const Icon = icons[tier.rewardType] || Gift;
  
  const progress = Math.min((userProgress / tier.minAmount) * 100, 100);

  return (
    <div className={`gradient-card rounded-lg p-4 transition-all duration-300 ${
      isActive ? 'ring-2 ring-white glow-effect' : 'hover:scale-105'
    }`}>
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center space-x-2">
          <Icon className={`w-5 h-5 ${isActive ? 'text-yellow-300' : 'text-white/70'}`} />
          <span className="text-white font-semibold">Tier {tier.level}</span>
        </div>
        <span className="text-white/80 text-sm">${tier.minAmount}+</span>
      </div>
      
      <p className="text-white/90 text-sm mb-3">{tier.rewardDescription}</p>
      
      {/* Progress bar */}
      <div className="w-full bg-white/20 rounded-full h-2 mb-2">
        <div 
          className="bg-gradient-to-r from-yellow-400 to-orange-500 h-2 rounded-full transition-all duration-500"
          style={{ width: `${progress}%` }}
        ></div>
      </div>
      
      <div className="text-white/70 text-xs">
        {progress >= 100 ? 'Unlocked!' : `$${(tier.minAmount - userProgress).toFixed(2)} to unlock`}
      </div>
    </div>
  );
}