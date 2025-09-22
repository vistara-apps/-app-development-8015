import { Target } from 'lucide-react';

export default function GoalProgress({ goal }) {
  const progress = (goal.currentAmount / goal.targetAmount) * 100;
  
  return (
    <div className="gradient-card rounded-lg p-4 mb-4">
      <div className="flex items-start space-x-3 mb-3">
        <img 
          src={goal.imageUrl} 
          alt={goal.title}
          className="w-16 h-16 rounded-md object-cover"
        />
        <div className="flex-1">
          <h3 className="text-white font-semibold text-lg">{goal.title}</h3>
          <p className="text-white/80 text-sm">{goal.description}</p>
        </div>
        <Target className="w-5 h-5 text-white/70" />
      </div>
      
      <div className="space-y-2">
        <div className="flex justify-between text-white/90 text-sm">
          <span>${goal.currentAmount} raised</span>
          <span>${goal.targetAmount} goal</span>
        </div>
        
        <div className="w-full bg-white/20 rounded-full h-3">
          <div 
            className="bg-gradient-to-r from-green-400 to-blue-500 h-3 rounded-full transition-all duration-500"
            style={{ width: `${Math.min(progress, 100)}%` }}
          ></div>
        </div>
        
        <div className="text-white/70 text-xs">
          {progress >= 100 ? 'Goal reached! 🎉' : `${(100 - progress).toFixed(1)}% to go`}
        </div>
      </div>
    </div>
  );
}