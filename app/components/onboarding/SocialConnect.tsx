'use client';

import { useState } from 'react';

export function SocialConnect() {
  const [connectedPlatforms, setConnectedPlatforms] = useState<string[]>([]);
  
  const handleConnect = (platform: string) => {
    // In a real implementation, this would open OAuth flow
    // For now, we'll just simulate connecting
    if (!connectedPlatforms.includes(platform)) {
      setConnectedPlatforms(prev => [...prev, platform]);
    }
  };
  
  const handleDisconnect = (platform: string) => {
    setConnectedPlatforms(prev => prev.filter(p => p !== platform));
  };
  
  const platforms = [
    {
      name: 'TikTok',
      icon: '🎵',
      description: 'Connect to find trending spots from your favorite creators',
    },
    {
      name: 'Instagram',
      icon: '📸',
      description: 'Discover local hotspots from your Instagram feed',
    },
    {
      name: 'Twitter',
      icon: '🐦',
      description: 'Stay updated with real-time trends from your network',
    },
  ];

  return (
    <div>
      <h2 className="text-3xl font-bold text-white mb-4">Connect Your Socials</h2>
      <p className="text-white/80 mb-8">
        Connect your social media accounts to get personalized recommendations
        based on your interests and network. This step is optional but recommended.
      </p>
      
      <div className="space-y-4">
        {platforms.map((platform) => (
          <div
            key={platform.name}
            className="glass-card p-4 flex items-center justify-between"
          >
            <div className="flex items-center">
              <div className="text-2xl mr-3">{platform.icon}</div>
              <div>
                <h3 className="text-white font-medium">{platform.name}</h3>
                <p className="text-white/60 text-sm">{platform.description}</p>
              </div>
            </div>
            
            {connectedPlatforms.includes(platform.name) ? (
              <button
                onClick={() => handleDisconnect(platform.name)}
                className="px-4 py-2 bg-white/10 hover:bg-white/20 text-white rounded-md transition-colors"
              >
                Disconnect
              </button>
            ) : (
              <button
                onClick={() => handleConnect(platform.name)}
                className="px-4 py-2 bg-accent hover:bg-accent/80 text-white rounded-md transition-colors"
              >
                Connect
              </button>
            )}
          </div>
        ))}
      </div>
      
      <div className="mt-6 text-white/60 text-sm text-center">
        We'll never post without your permission. You can disconnect at any time.
      </div>
    </div>
  );
}

