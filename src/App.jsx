import { useState } from 'react';
import { Gift, Target, Crown, Sparkles } from 'lucide-react';
import AppShell from './components/AppShell';
import CreatorProfile from './components/CreatorProfile';
import TierCard from './components/TierCard';
import GoalProgress from './components/GoalProgress';
import ContentCard from './components/ContentCard';
import { mockCreator, mockUser } from './data/mockData';

function App() {
  const [activeTab, setActiveTab] = useState('overview');
  const [userTipTotal, setUserTipTotal] = useState(25); // Mock total tips from user to creator

  const tabs = [
    { id: 'overview', label: 'Overview', icon: Sparkles },
    { id: 'goals', label: 'Goals', icon: Target },
    { id: 'tiers', label: 'Tiers', icon: Crown },
    { id: 'content', label: 'Content', icon: Gift },
  ];

  const renderTabContent = () => {
    switch (activeTab) {
      case 'overview':
        return (
          <div className="space-y-6">
            <CreatorProfile creator={mockCreator} />
            
            {/* Featured goal */}
            <div>
              <h3 className="text-white font-semibold text-lg mb-3 flex items-center space-x-2">
                <Target className="w-5 h-5" />
                <span>Current Goals</span>
              </h3>
              <GoalProgress goal={mockCreator.tipGoals[0]} />
            </div>
            
            {/* Featured tier */}
            <div>
              <h3 className="text-white font-semibold text-lg mb-3 flex items-center space-x-2">
                <Crown className="w-5 h-5" />
                <span>Your Progress</span>
              </h3>
              <TierCard 
                tier={mockCreator.tippingTiers[1]} 
                isActive={userTipTotal >= mockCreator.tippingTiers[1].minAmount}
                userProgress={userTipTotal}
              />
            </div>
          </div>
        );
        
      case 'goals':
        return (
          <div className="space-y-4">
            <h3 className="text-white font-semibold text-lg mb-3 flex items-center space-x-2">
              <Target className="w-5 h-5" />
              <span>All Goals</span>
            </h3>
            {mockCreator.tipGoals.map(goal => (
              <GoalProgress key={goal.goalId} goal={goal} />
            ))}
          </div>
        );
        
      case 'tiers':
        return (
          <div className="space-y-4">
            <h3 className="text-white font-semibold text-lg mb-3 flex items-center space-x-2">
              <Crown className="w-5 h-5" />
              <span>Tipping Tiers</span>
            </h3>
            {mockCreator.tippingTiers.map(tier => (
              <TierCard 
                key={tier.tierId} 
                tier={tier}
                isActive={userTipTotal >= tier.minAmount}
                userProgress={userTipTotal}
              />
            ))}
          </div>
        );
        
      case 'content':
        return (
          <div className="space-y-4">
            <h3 className="text-white font-semibold text-lg mb-3 flex items-center space-x-2">
              <Gift className="w-5 h-5" />
              <span>Exclusive Content</span>
            </h3>
            {mockCreator.exclusiveContent.map(content => (
              <ContentCard 
                key={content.contentId} 
                content={content}
                variant={userTipTotal >= content.unlockAmount ? "unlocked" : "locked"}
                userTipTotal={userTipTotal}
              />
            ))}
          </div>
        );
        
      default:
        return null;
    }
  };

  return (
    <AppShell>
      <div className="max-w-md mx-auto">
        {/* Tab Navigation */}
        <div className="gradient-card rounded-lg p-2 mb-6">
          <div className="grid grid-cols-4 gap-1">
            {tabs.map(tab => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex flex-col items-center space-y-1 p-3 rounded-md transition-all duration-200 ${
                    activeTab === tab.id 
                      ? 'bg-white text-primary shadow-lg' 
                      : 'text-white/70 hover:text-white hover:bg-white/10'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="text-xs font-medium">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Tab Content */}
        {renderTabContent()}
      </div>
    </AppShell>
  );
}

export default App;