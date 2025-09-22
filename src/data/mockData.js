export const mockCreator = {
  creatorId: "creator-1",
  fName: "Alex Chen",
  fUsername: "alexchen",
  profilePicUrl: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&h=150&fit=crop&crop=face",
  baseUrl: "alexchen.base.eth",
  tipGoals: [
    {
      goalId: "goal-1",
      creatorId: "creator-1",
      title: "New Camera Equipment",
      description: "Help me upgrade my setup for better content quality!",
      targetAmount: 1000,
      currentAmount: 650,
      imageUrl: "https://images.unsplash.com/photo-1606983340126-99ab4feaa64a?w=400&h=200&fit=crop"
    },
    {
      goalId: "goal-2",
      creatorId: "creator-1",
      title: "Studio Rent",
      description: "Monthly studio space for creating content",
      targetAmount: 500,
      currentAmount: 320,
      imageUrl: "https://images.unsplash.com/photo-1604842635665-3d0f5d2b6e21?w=400&h=200&fit=crop"
    }
  ],
  tippingTiers: [
    {
      tierId: "tier-1",
      creatorId: "creator-1",
      level: 1,
      minAmount: 5,
      rewardDescription: "Thank you message + Discord access",
      rewardType: "basic"
    },
    {
      tierId: "tier-2",
      creatorId: "creator-1",
      level: 2,
      minAmount: 25,
      rewardDescription: "Personal shout-out + exclusive content",
      rewardType: "premium"
    },
    {
      tierId: "tier-3",
      creatorId: "creator-1",
      level: 3,
      minAmount: 100,
      rewardDescription: "1-on-1 video call + all previous rewards",
      rewardType: "vip"
    }
  ],
  exclusiveContent: [
    {
      contentId: "content-1",
      creatorId: "creator-1",
      title: "Behind the Scenes: Studio Tour",
      description: "Exclusive look at my creative process and workspace",
      url: "https://example.com/exclusive-1",
      accessTier: 2,
      unlockAmount: 25
    },
    {
      contentId: "content-2",
      creatorId: "creator-1",
      title: "Early Access: Next Project Preview",
      description: "Be the first to see what I'm working on next",
      url: "https://example.com/exclusive-2",
      accessTier: 3,
      unlockAmount: 100
    }
  ]
};

export const mockUser = {
  userId: "user-1",
  fName: "Sarah",
  fUsername: "sarahj",
  profilePicUrl: "https://images.unsplash.com/photo-1494790108755-2616b5b25b7d?w=150&h=150&fit=crop&crop=face",
  baseUrl: "sarahj.base.eth",
  tipHistory: [
    {
      tipId: "tip-1",
      tipperId: "user-1",
      creatorId: "creator-1",
      amount: 25,
      timestamp: new Date().toISOString(),
      message: "Love your content! Keep it up!",
      tierAchieved: 2,
      isPersonalized: true
    }
  ]
};