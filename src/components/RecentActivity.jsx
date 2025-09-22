import React from 'react';
import { useApp } from '../context/AppContext';
import { Clock, MessageCircle, Gift } from 'lucide-react';

const RecentActivity = () => {
  const { userTips } = useApp();
  
  // Show recent tips (latest 3)
  const recentTips = userTips.slice(-3).reverse();

  if (recentTips.length === 0) {
    return (
      <div className="glass-card rounded-lg p-6">
        <h3 className="text-lg font-semibold text-white mb-4">Recent Activity</h3>
        <div className="text-center py-8">
          <Gift className="w-12 h-12 text-white/40 mx-auto mb-3" />
          <p className="text-white/60">No tips yet. Be the first to support!</p>
        </div>
      </div>
    );
  }

  return (
    <div className="glass-card rounded-lg p-6">
      <h3 className="text-lg font-semibold text-white mb-4">Your Recent Tips</h3>
      
      <div className="space-y-3">
        {recentTips.map((tip) => (
          <div key={tip.tipId} className="flex items-start space-x-3 p-3 bg-white/10 rounded-lg">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-400 to-purple-600 flex items-center justify-center">
              <Gift className="w-5 h-5 text-white" />
            </div>
            
            <div className="flex-1">
              <div className="flex items-center justify-between">
                <span className="text-white font-medium">${tip.amount}</span>
                <div className="flex items-center space-x-1 text-xs text-white/60">
                  <Clock className="w-3 h-3" />
                  <span>{new Date(tip.timestamp).toLocaleDateString()}</span>
                </div>
              </div>
              
              {tip.message && (
                <div className="flex items-start space-x-1 mt-1">
                  <MessageCircle className="w-3 h-3 text-white/60 mt-0.5 flex-shrink-0" />
                  <p className="text-white/80 text-sm">{tip.message}</p>
                </div>
              )}
              
              {tip.tierAchieved > 0 && (
                <div className="mt-1">
                  <span className="inline-block px-2 py-1 bg-purple-500/20 text-purple-300 text-xs rounded">
                    Tier {tip.tierAchieved} Achieved
                  </span>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RecentActivity;