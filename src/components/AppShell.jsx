import React from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { Heart, Menu, Bell, Share2 } from 'lucide-react';

const AppShell = ({ children, title = "Pawsitive Match 2.0" }) => {
  return (
    <div className="min-h-screen bg-app-bg">
      {/* Header */}
      <header className="bg-app-surface shadow-app-card sticky top-0 z-50">
        <div className="max-w-3xl mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-app-primary rounded-full flex items-center justify-center">
                <Heart className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-lg font-bold text-app-text-primary">{title}</h1>
                <p className="text-xs text-app-text-secondary">Your Smartest Path to a Forever Friend</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-2">
              <button className="p-2 rounded-app-md hover:bg-gray-100 transition-colors">
                <Bell className="w-5 h-5 text-app-text-secondary" />
              </button>
              <button className="p-2 rounded-app-md hover:bg-gray-100 transition-colors">
                <Share2 className="w-5 h-5 text-app-text-secondary" />
              </button>
              <div className="scale-75">
                <ConnectButton />
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-3xl mx-auto px-4 py-6">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-app-surface border-t border-gray-200 mt-12">
        <div className="max-w-3xl mx-auto px-4 py-6">
          <div className="text-center">
            <p className="app-caption">Built on Base • Powered by AI • Made with ❤️ for pets</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default AppShell;