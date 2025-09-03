'use client';

import { useState, useEffect, useRef } from 'react';
import { Recommendation } from '../types';
import { MapPin } from './MapPin';

interface InteractiveMapProps {
  recommendations: Recommendation[];
  selectedRecommendation: Recommendation | null;
  onPinClick: (recommendation: Recommendation) => void;
}

export function InteractiveMap({
  recommendations,
  selectedRecommendation,
  onPinClick,
}: InteractiveMapProps) {
  const mapRef = useRef<HTMLDivElement>(null);
  const [mapDimensions, setMapDimensions] = useState({ width: 0, height: 0 });
  const [isLoading, setIsLoading] = useState(true);
  
  // Calculate map dimensions on mount and resize
  useEffect(() => {
    const updateDimensions = () => {
      if (mapRef.current) {
        setMapDimensions({
          width: mapRef.current.offsetWidth,
          height: mapRef.current.offsetHeight,
        });
      }
    };
    
    // Initial calculation
    updateDimensions();
    
    // Update on resize
    window.addEventListener('resize', updateDimensions);
    
    // Simulate map loading
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);
    
    return () => {
      window.removeEventListener('resize', updateDimensions);
      clearTimeout(timer);
    };
  }, []);
  
  // Calculate pin positions based on coordinates
  const getPinPosition = (lat: number, lng: number) => {
    // In a real implementation, this would use the Google Maps API
    // For now, we'll use a simple mapping function
    
    // Define map boundaries
    const mapBounds = {
      north: 40.8,
      south: 40.7,
      east: -73.9,
      west: -74.1,
    };
    
    // Calculate position as percentage of map dimensions
    const x = ((lng - mapBounds.west) / (mapBounds.east - mapBounds.west)) * mapDimensions.width;
    const y = ((mapBounds.north - lat) / (mapBounds.north - mapBounds.south)) * mapDimensions.height;
    
    return { x, y };
  };
  
  return (
    <div className="glass-card overflow-hidden">
      <div className="p-4 border-b border-white/10 flex items-center justify-between">
        <h3 className="text-white font-bold">Explore Map</h3>
        
        <div className="flex items-center space-x-2">
          <button className="p-2 bg-white/10 hover:bg-white/20 rounded-full text-white transition-colors">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <circle cx="12" cy="12" r="3" />
              <path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-2 2 2 2 0 01-2-2v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83 0 2 2 0 010-2.83l.06-.06a1.65 1.65 0 00.33-1.82 1.65 1.65 0 00-1.51-1H3a2 2 0 01-2-2 2 2 0 012-2h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 010-2.83 2 2 0 012.83 0l.06.06a1.65 1.65 0 001.82.33H9a1.65 1.65 0 001-1.51V3a2 2 0 012-2 2 2 0 012 2v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 0 2 2 0 010 2.83l-.06.06a1.65 1.65 0 00-.33 1.82V9a1.65 1.65 0 001.51 1H21a2 2 0 012 2 2 2 0 01-2 2h-.09a1.65 1.65 0 00-1.51 1z" />
            </svg>
          </button>
          
          <button className="p-2 bg-white/10 hover:bg-white/20 rounded-full text-white transition-colors">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <circle cx="12" cy="12" r="10" />
              <circle cx="12" cy="12" r="3" />
            </svg>
          </button>
          
          <button className="p-2 bg-white/10 hover:bg-white/20 rounded-full text-white transition-colors">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
          </button>
        </div>
      </div>
      
      <div
        ref={mapRef}
        className="relative h-96 bg-gray-800 overflow-hidden"
      >
        {isLoading ? (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-white"></div>
          </div>
        ) : (
          <>
            {/* Map background (in a real implementation, this would be a Google Map) */}
            <img
              src="https://maps.googleapis.com/maps/api/staticmap?center=40.7128,-74.0060&zoom=13&size=1200x800&style=feature:all|element:labels|visibility:off&style=feature:landscape|color:0x242f3e&style=feature:road|color:0x3c4a5d&style=feature:water|color:0x1a2639&key=YOUR_API_KEY"
              alt="Map"
              className="w-full h-full object-cover"
            />
            
            {/* Map pins */}
            {recommendations.map((recommendation) => (
              <MapPin
                key={recommendation.recommendationId}
                recommendation={recommendation}
                position={getPinPosition(recommendation.latitude, recommendation.longitude)}
                variant={
                  selectedRecommendation?.recommendationId === recommendation.recommendationId
                    ? 'active'
                    : 'inactive'
                }
                onClick={() => onPinClick(recommendation)}
              />
            ))}
            
            {/* Map controls */}
            <div className="absolute bottom-4 right-4 flex flex-col space-y-2">
              <button className="w-8 h-8 bg-white/10 backdrop-blur-lg hover:bg-white/20 rounded-full flex items-center justify-center text-white transition-colors">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M12 5v14M5 12h14" />
                </svg>
              </button>
              
              <button className="w-8 h-8 bg-white/10 backdrop-blur-lg hover:bg-white/20 rounded-full flex items-center justify-center text-white transition-colors">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M5 12h14" />
                </svg>
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

