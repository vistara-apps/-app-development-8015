import React from 'react';
import { useApp } from '../../context/AppContext';
import ContentCard from '../ContentCard';

const ExclusiveView = () => {
  const { creator, exclusiveContentAccess, userTotalTipped } = useApp();

  return (
    <div className="space-y-6">
      <div className="glass-card rounded-lg p-6">
        <h2 className="text-2xl font-bold text-white mb-2">Exclusive Content</h2>
        <p className="text-white/80">
          Unlock special content by reaching tipping milestones!
        </p>
      </div>

      <div className="grid gap-4">
        {creator.exclusiveContent.map((content) => {
          const isUnlocked = userTotalTipped >= content.unlockAmount;
          return (
            <ContentCard
              key={content.contentId}
              content={content}
              variant={isUnlocked ? 'unlocked' : 'locked'}
              userTotal={userTotalTipped}
            />
          );
        })}
      </div>

      {exclusiveContentAccess.length === 0 && (
        <div className="glass-card rounded-lg p-8 text-center">
          <div className="text-white/60 mb-4">
            Start tipping to unlock exclusive content!
          </div>
          <p className="text-white/80">
            Your first exclusive content unlocks at $25 in total tips.
          </p>
        </div>
      )}
    </div>
  );
};

export default ExclusiveView;