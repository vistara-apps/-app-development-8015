import React from 'react';
import { useApp } from '../context/AppContext';
import Header from './Header';
import HomeView from './views/HomeView';
import TiersView from './views/TiersView';
import GoalsView from './views/GoalsView';
import ExclusiveView from './views/ExclusiveView';
import TipModal from './TipModal';
import FloatingElements from './FloatingElements';

const AppShell = () => {
  const { currentView } = useApp();

  const renderView = () => {
    switch (currentView) {
      case 'tiers':
        return <TiersView />;
      case 'goals':
        return <GoalsView />;
      case 'exclusive':
        return <ExclusiveView />;
      default:
        return <HomeView />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-400 via-purple-500 to-purple-700 relative overflow-hidden">
      <FloatingElements />
      <div className="relative z-10">
        <Header />
        <main className="container mx-auto px-4 sm:px-6 py-6">
          {renderView()}
        </main>
      </div>
      <TipModal />
    </div>
  );
};

export default AppShell;