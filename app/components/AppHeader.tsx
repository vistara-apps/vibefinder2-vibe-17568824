'use client';

import { ConnectWallet } from '@coinbase/onchainkit/wallet';
import { MapPin, Search, Bell, User } from 'lucide-react';

export function AppHeader() {
  return (
    <header className="glass-card mx-4 mt-4 p-4 mb-0">
      <div className="max-w-screen-xl mx-auto flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <MapPin className="h-8 w-8 text-accent" />
          <span className="text-white font-bold text-xl">VibeFinder</span>
        </div>

        <nav className="hidden md:flex items-center space-x-8">
          <a href="#" className="text-white/80 hover:text-white transition-colors">Home</a>
          <a href="#" className="text-white/80 hover:text-white transition-colors">Discover</a>
          <a href="#" className="text-white/80 hover:text-white transition-colors">Trending ↗</a>
          <a href="#" className="text-white/80 hover:text-white transition-colors">Explore</a>
          <a href="#" className="text-white/80 hover:text-white transition-colors">Vibes</a>
        </nav>

        <div className="flex items-center space-x-4">
          <button className="text-white/80 hover:text-white transition-colors">
            <Search className="h-5 w-5" />
          </button>
          <button className="text-white/80 hover:text-white transition-colors">
            <Bell className="h-5 w-5" />
          </button>
          <ConnectWallet className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg" />
        </div>
      </div>
    </header>
  );
}
