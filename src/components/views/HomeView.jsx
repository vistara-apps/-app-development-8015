import React from 'react';
import { useApp } from '../../context/AppContext';
import TipButton from '../TipButton';
import CreatorProfile from '../CreatorProfile';
import RecentActivity from '../RecentActivity';

const HomeView = () => {
  const { creator } = useApp();

  return (
    <div className="space-y-6">
      <CreatorProfile creator={creator} />
      
      <div className="glass-card rounded-lg p-6">
        <h2 className="text-xl font-semibold text-white mb-4">Support {creator.fName}</h2>
        <p className="text-white/80 mb-6">
          Show your appreciation and help {creator.fName} create amazing content. 
          Your tips directly support their creative journey!
        </p>
        
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
          {[5, 10, 25, 50].map(amount => (
            <TipButton
              key={amount}
              amount={amount}
              variant="secondary"
              className="text-center"
            >
              ${amount}
            </TipButton>
          ))}
        </div>
        
        <TipButton
          variant="primary"
          className="w-full"
          onClick={() => setTipModal({ isOpen: true, selectedTier: null })}
        >
          Custom Tip Amount
        </TipButton>
      </div>

      <RecentActivity />
    </div>
  );
};

export default HomeView;