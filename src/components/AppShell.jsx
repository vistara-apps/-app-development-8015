import { ConnectButton } from '@rainbow-me/rainbowkit';

export default function AppShell({ children }) {
  return (
    <div className="min-h-screen gradient-bg">
      {/* Header */}
      <header className="px-6 py-4 flex justify-between items-center">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
            <span className="text-primary font-bold text-lg">G</span>
          </div>
          <h1 className="text-white font-bold text-xl">GratitudeFlow</h1>
        </div>
        <ConnectButton />
      </header>

      {/* Main Content */}
      <main className="px-6 pb-6">
        {children}
      </main>

      {/* Floating decorative elements */}
      <div className="fixed top-20 left-10 w-4 h-4 bg-white/20 rounded-full animate-pulse"></div>
      <div className="fixed top-40 right-20 w-6 h-6 bg-white/10 rounded-full animate-bounce"></div>
      <div className="fixed bottom-20 left-20 w-3 h-3 bg-white/30 rounded-full animate-pulse"></div>
    </div>
  );
}