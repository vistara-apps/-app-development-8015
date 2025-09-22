import React, { createContext, useContext, useState, useEffect } from 'react';

const AppContext = createContext();

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}

// Mock data structure following the specified data model
const mockCreator = {
  creatorId: '1',
  fName: 'Alex',
  fUsername: 'alexcreates',
  profilePicUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
  baseUrl: 'alexcreates.base.eth',
  tipGoals: [
    {
      goalId: '1',
      creatorId: '1',
      title: 'New Camera Equipment',
      description: 'Help me upgrade my setup for better content!',
      targetAmount: 1000,
      currentAmount: 650,
      imageUrl: 'https://images.unsplash.com/photo-1606983340126-99ab4feaa64a?w=300&h=200&fit=crop'
    },
    {
      goalId: '2',
      creatorId: '1',
      title: 'Studio Renovation',
      description: 'Creating a better space for all of us',
      targetAmount: 2500,
      currentAmount: 890,
      imageUrl: 'https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=300&h=200&fit=crop'
    }
  ],
  tippingTiers: [
    {
      tierId: '1',
      creatorId: '1',
      level: 1,
      minAmount: 5,
      rewardDescription: 'Supporter Badge + Thank You Message',
      rewardType: 'badge'
    },
    {
      tierId: '2',
      creatorId: '1',
      level: 2,
      minAmount: 25,
      rewardDescription: 'Early Access to Content + Personal Shout-out',
      rewardType: 'early_access'
    },
    {
      tierId: '3',
      creatorId: '1',
      level: 3,
      minAmount: 100,
      rewardDescription: 'Exclusive Behind-the-Scenes + Video Message',
      rewardType: 'exclusive_content'
    }
  ],
  exclusiveContent: [
    {
      contentId: '1',
      creatorId: '1',
      title: 'Behind the Scenes: Studio Tour',
      description: 'Exclusive look at how I create content',
      url: 'https://example.com/exclusive1',
      accessTier: 2,
      unlockAmount: 25
    },
    {
      contentId: '2',
      creatorId: '1',
      title: 'Advanced Tutorial Series',
      description: 'Deep dive into my creative process',
      url: 'https://example.com/exclusive2',
      accessTier: 3,
      unlockAmount: 100
    }
  ]
};

export function AppProvider({ children }) {
  const [currentView, setCurrentView] = useState('home');
  const [creator, setCreator] = useState(mockCreator);
  const [userTips, setUserTips] = useState([]);
  const [userTotalTipped, setUserTotalTipped] = useState(0);
  const [userCurrentTier, setUserCurrentTier] = useState(0);
  const [tipModal, setTipModal] = useState({ isOpen: false, selectedTier: null });
  const [exclusiveContentAccess, setExclusiveContentAccess] = useState([]);

  // Calculate user's current tier based on total tipped
  useEffect(() => {
    const currentTier = creator.tippingTiers
      .slice()
      .reverse()
      .find(tier => userTotalTipped >= tier.minAmount);
    setUserCurrentTier(currentTier?.level || 0);
  }, [userTotalTipped, creator.tippingTiers]);

  // Update exclusive content access based on user tier
  useEffect(() => {
    const accessibleContent = creator.exclusiveContent.filter(
      content => userTotalTipped >= content.unlockAmount
    );
    setExclusiveContentAccess(accessibleContent);
  }, [userTotalTipped, creator.exclusiveContent]);

  const addTip = (tipData) => {
    const newTip = {
      tipId: Date.now().toString(),
      tipperId: 'current-user',
      creatorId: creator.creatorId,
      amount: tipData.amount,
      timestamp: new Date().toISOString(),
      message: tipData.message || '',
      tierAchieved: userCurrentTier,
      isPersonalized: Boolean(tipData.message)
    };

    setUserTips(prev => [...prev, newTip]);
    setUserTotalTipped(prev => prev + tipData.amount);

    // Update creator's goal progress
    if (tipData.goalId) {
      setCreator(prev => ({
        ...prev,
        tipGoals: prev.tipGoals.map(goal =>
          goal.goalId === tipData.goalId
            ? { ...goal, currentAmount: goal.currentAmount + tipData.amount }
            : goal
        )
      }));
    }
  };

  const value = {
    currentView,
    setCurrentView,
    creator,
    setCreator,
    userTips,
    userTotalTipped,
    userCurrentTier,
    exclusiveContentAccess,
    tipModal,
    setTipModal,
    addTip
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
}