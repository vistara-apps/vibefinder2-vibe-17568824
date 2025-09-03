'use client';

import { useState } from 'react';
import { Recommendation } from '../types';
import { VibeTag } from './VibeTag';
import { useAuth } from '../lib/auth/useAuth';
import { saveRecommendation } from '../lib/recommendations/engine';

interface RecommendationCardProps {
  recommendation: Recommendation;
  variant: 'expanded' | 'collapsed';
  onExpand?: () => void;
  onCollapse?: () => void;
}

export function RecommendationCard({
  recommendation,
  variant,
  onExpand,
  onCollapse,
}: RecommendationCardProps) {
  const { user } = useAuth();
  const [isSaved, setIsSaved] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  
  const handleSave = async (e: React.MouseEvent) => {
    e.stopPropagation();
    
    if (!user) {
      // Redirect to sign in or show sign in modal
      return;
    }
    
    setIsLoading(true);
    
    try {
      await saveRecommendation(user.id, recommendation.recommendationId);
      setIsSaved(true);
    } catch (error) {
      console.error('Error saving recommendation:', error);
    } finally {
      setIsLoading(false);
    }
  };
  
  const handleCardClick = () => {
    if (variant === 'collapsed' && onExpand) {
      onExpand();
    } else if (variant === 'expanded' && onCollapse) {
      onCollapse();
    }
  };
  
  return (
    <div
      className={`glass-card overflow-hidden transition-all duration-300 cursor-pointer ${
        variant === 'expanded' ? 'p-0' : 'p-4'
      }`}
      onClick={handleCardClick}
    >
      {variant === 'expanded' ? (
        <div>
          <div className="relative h-48">
            <img
              src={recommendation.image_url}
              alt={recommendation.title}
              className="w-full h-full object-cover"
            />
            
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex flex-col justify-end p-4">
              <div className="flex items-center justify-between">
                <h3 className="text-white font-bold text-lg">{recommendation.title}</h3>
                
                <div className="flex items-center space-x-2">
                  <button
                    onClick={handleSave}
                    disabled={isLoading || isSaved}
                    className={`p-2 rounded-full transition-colors ${
                      isSaved
                        ? 'bg-accent text-white'
                        : 'bg-white/20 hover:bg-white/30 text-white'
                    }`}
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-5 w-5"
                      viewBox="0 0 24 24"
                      fill={isSaved ? 'currentColor' : 'none'}
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M19 21l-7-5-7 5V5a2 2 0 012-2h10a2 2 0 012 2v16z"
                      />
                    </svg>
                  </button>
                  
                  <button className="p-2 bg-white/20 hover:bg-white/30 rounded-full text-white transition-colors">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-5 w-5"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"
                      />
                    </svg>
                  </button>
                </div>
              </div>
              
              <p className="text-white/80 text-sm mt-1">{recommendation.venue_name}</p>
            </div>
            
            <div className="absolute top-4 right-4 bg-black/50 text-white px-2 py-1 rounded-full text-xs font-medium">
              {recommendation.trend_score}% Trending
            </div>
          </div>
          
          <div className="p-4">
            <div className="flex flex-wrap gap-2 mb-3">
              {recommendation.vibe_tags.map((tag) => (
                <VibeTag key={tag} tag={tag} />
              ))}
            </div>
            
            <p className="text-white/80 mb-4">{recommendation.description}</p>
            
            <div className="border-t border-white/10 pt-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <div className="bg-white/10 p-2 rounded-full">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-5 w-5 text-white"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                      />
                    </svg>
                  </div>
                  <div>
                    <p className="text-white text-sm font-medium">
                      {recommendation.location}
                    </p>
                    <p className="text-white/60 text-xs">2.3 miles away</p>
                  </div>
                </div>
                
                <a
                  href={`https://maps.google.com/?q=${recommendation.latitude},${recommendation.longitude}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-accent hover:bg-accent/80 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors"
                  onClick={(e) => e.stopPropagation()}
                >
                  Directions
                </a>
              </div>
            </div>
            
            {recommendation.video_url && (
              <div className="mt-4 border-t border-white/10 pt-4">
                <h4 className="text-white font-medium mb-2">Why It's Trending</h4>
                <div className="relative h-40 bg-black/20 rounded-md overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-12 w-12 text-white/80"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                    >
                      <path
                        fillRule="evenodd"
                        d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zm-2 14.5v-9l6 4.5-6 4.5z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      ) : (
        <div className="flex items-center space-x-3">
          <div className="w-16 h-16 rounded-md overflow-hidden flex-shrink-0">
            <img
              src={recommendation.image_url}
              alt={recommendation.title}
              className="w-full h-full object-cover"
            />
          </div>
          
          <div className="flex-1 min-w-0">
            <h3 className="text-white font-medium truncate">{recommendation.title}</h3>
            <p className="text-white/60 text-sm truncate">{recommendation.venue_name}</p>
            
            <div className="flex items-center space-x-2 mt-1">
              <span className="text-accent text-xs font-medium">
                {recommendation.trend_score}% Trending
              </span>
              
              <span className="text-white/40">•</span>
              
              <span className="text-white/60 text-xs">
                {recommendation.location}
              </span>
            </div>
          </div>
          
          <button
            onClick={handleSave}
            disabled={isLoading || isSaved}
            className={`p-2 rounded-full transition-colors ${
              isSaved
                ? 'bg-accent text-white'
                : 'bg-white/10 hover:bg-white/20 text-white'
            }`}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              viewBox="0 0 24 24"
              fill={isSaved ? 'currentColor' : 'none'}
              stroke="currentColor"
              strokeWidth="2"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M19 21l-7-5-7 5V5a2 2 0 012-2h10a2 2 0 012 2v16z"
              />
            </svg>
          </button>
        </div>
      )}
    </div>
  );
}

