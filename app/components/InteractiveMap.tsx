'use client';

import { useState } from 'react';
import { Recommendation } from '../types';
import { MapPin } from './MapPin';

interface InteractiveMapProps {
  recommendations: Recommendation[];
  onPinClick: (recommendation: Recommendation) => void;
  selectedRecommendation: Recommendation | null;
}

export function InteractiveMap({ 
  recommendations, 
  onPinClick, 
  selectedRecommendation 
}: InteractiveMapProps) {
  // Mock map coordinates - in a real app, this would be an actual map component
  const mapStyle = {
    backgroundImage: `
      radial-gradient(circle at 20% 30%, rgba(59, 130, 246, 0.3) 0%, transparent 50%),
      radial-gradient(circle at 80% 70%, rgba(139, 92, 246, 0.3) 0%, transparent 50%),
      radial-gradient(circle at 40% 80%, rgba(168, 85, 247, 0.2) 0%, transparent 50%)
    `,
  };

  return (
    <div className="relative h-80 rounded-lg overflow-hidden" style={mapStyle}>
      {/* Mock map grid lines */}
      <svg className="absolute inset-0 w-full h-full opacity-20" viewBox="0 0 400 300">
        <defs>
          <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="1"/>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />
        
        {/* Mock street lines */}
        <path d="M50,50 Q150,80 250,60 T350,90" stroke="rgba(255,255,255,0.3)" strokeWidth="2" fill="none" />
        <path d="M80,120 Q180,140 280,130 T380,150" stroke="rgba(255,255,255,0.3)" strokeWidth="2" fill="none" />
        <path d="M30,180 Q130,200 230,190 T330,210" stroke="rgba(255,255,255,0.3)" strokeWidth="2" fill="none" />
      </svg>

      {/* Map pins for recommendations */}
      {recommendations.map((recommendation, index) => (
        <MapPin
          key={recommendation.recommendationId}
          recommendation={recommendation}
          position={{
            x: 80 + (index * 60) % 240,
            y: 60 + (index * 45) % 180
          }}
          variant={selectedRecommendation?.recommendationId === recommendation.recommendationId ? 'active' : 'inactive'}
          onClick={() => onPinClick(recommendation)}
        />
      ))}

      {/* Map legend */}
      <div className="absolute bottom-4 left-4 text-white/60 text-sm">
        <div className="flex items-center space-x-2 mb-1">
          <div className="w-3 h-3 rounded-full bg-accent"></div>
          <span>Trending Now</span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 rounded-full bg-purple-500"></div>
          <span>Popular Spots</span>
        </div>
      </div>
    </div>
  );
}
