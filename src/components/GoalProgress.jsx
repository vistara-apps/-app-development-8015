import React from 'react';

const GoalProgress = ({ goal }) => {
  const progress = Math.min((goal.currentAmount / goal.targetAmount) * 100, 100);
  const remaining = Math.max(goal.targetAmount - goal.currentAmount, 0);

  return (
    <div>
      <div className="flex items-start space-x-4 mb-4">
        <img
          src={goal.imageUrl}
          alt={goal.title}
          className="w-16 h-16 rounded-lg object-cover border border-white/30"
        />
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-white mb-1">
            {goal.title}
          </h3>
          <p className="text-white/70 text-sm">{goal.description}</p>
        </div>
      </div>

      <div className="space-y-3">
        <div className="flex justify-between text-sm">
          <span className="text-white/70">Progress</span>
          <span className="text-white font-medium">
            ${goal.currentAmount} / ${goal.targetAmount}
          </span>
        </div>
        
        <div className="w-full bg-white/20 rounded-full h-3 overflow-hidden">
          <div 
            className="bg-gradient-to-r from-green-400 to-blue-500 h-3 rounded-full transition-all duration-500 relative"
            style={{ width: `${progress}%` }}
          >
            <div className="absolute inset-0 bg-white/20 animate-pulse" />
          </div>
        </div>
        
        <div className="flex justify-between text-sm">
          <span className="text-green-400 font-medium">
            {progress.toFixed(1)}% Complete
          </span>
          <span className="text-white/70">
            ${remaining} remaining
          </span>
        </div>
      </div>
    </div>
  );
};

export default GoalProgress;