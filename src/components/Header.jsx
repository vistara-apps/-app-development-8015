import React from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { useApp } from '../context/AppContext';
import { Home, Award, Target, Lock, Sparkles } from 'lucide-react';

const Header = () => {
  const { currentView, setCurrentView, userCurrentTier, userTotalTipped } = useApp();

  const navItems = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'tiers', label: 'Tiers', icon: Award },
    { id: 'goals', label: 'Goals', icon: Target },
    { id: 'exclusive', label: 'Exclusive', icon: Lock },
  ];

  return (
    <header className="glass-card border-b border-white/20 sticky top-0 z-50">
      <div className="container mx-auto px-4 sm:px-6 py-4">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-400 to-purple-600 flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-xl font-bold text-white">GratitudeFlow</h1>
          </div>
          <ConnectButton />
        </div>

        {/* User Stats */}
        <div className="flex items-center justify-between mb-4 p-3 glass-card rounded-lg">
          <div className="text-center">
            <div className="text-sm text-white/70">Total Tipped</div>
            <div className="text-lg font-semibold text-white">${userTotalTipped}</div>
          </div>
          <div className="text-center">
            <div className="text-sm text-white/70">Current Tier</div>
            <div className="text-lg font-semibold text-white">
              {userCurrentTier > 0 ? `Level ${userCurrentTier}` : 'None'}
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex space-x-1 bg-white/10 rounded-lg p-1">
          {navItems.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setCurrentView(id)}
              className={`flex-1 flex flex-col items-center py-2 px-3 rounded-md transition-all duration-150 ${
                currentView === id
                  ? 'bg-white/20 text-white shadow-lg'
                  : 'text-white/70 hover:text-white hover:bg-white/10'
              }`}
            >
              <Icon className="w-4 h-4 mb-1" />
              <span className="text-xs font-medium">{label}</span>
            </button>
          ))}
        </nav>
      </div>
    </header>
  );
};

export default Header;