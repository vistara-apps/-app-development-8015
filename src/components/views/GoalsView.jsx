import React from 'react';
import { useApp } from '../../context/AppContext';
import GoalProgress from '../GoalProgress';
import TipButton from '../TipButton';

const GoalsView = () => {
  const { creator, setTipModal } = useApp();

  return (
    <div className="space-y-6">
      <div className="glass-card rounded-lg p-6">
        <h2 className="text-2xl font-bold text-white mb-2">Creator Goals</h2>
        <p className="text-white/80">
          Help {creator.fName} achieve their goals and see your direct impact!
        </p>
      </div>

      <div className="grid gap-6">
        {creator.tipGoals.map((goal) => (
          <div key={goal.goalId} className="glass-card rounded-lg p-6">
            <GoalProgress goal={goal} />
            
            <div className="mt-6 grid grid-cols-3 gap-3">
              {[10, 25, 50].map(amount => (
                <TipButton
                  key={amount}
                  amount={amount}
                  goalId={goal.goalId}
                  variant="secondary"
                  className="text-center text-sm"
                >
                  +${amount}
                </TipButton>
              ))}
            </div>
            
            <TipButton
              variant="primary"
              className="w-full mt-3"
              onClick={() => setTipModal({ 
                isOpen: true, 
                selectedTier: null, 
                goalId: goal.goalId 
              })}
            >
              Support This Goal
            </TipButton>
          </div>
        ))}
      </div>
    </div>
  );
};

export default GoalsView;