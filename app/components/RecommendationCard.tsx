'use client';

import { Heart, MapPin, TrendingUp, Clock } from 'lucide-react';
import { Recommendation, RecommendationCardVariant } from '../types';
import { VibeTag } from './VibeTag';

interface RecommendationCardProps {
  recommendation: Recommendation;
  variant: RecommendationCardVariant;
  onClick?: () => void;
}

export function RecommendationCard({ 
  recommendation, 
  variant,
  onClick 
}: RecommendationCardProps) {
  const isExpanded = variant === 'expanded';

  return (
    <div 
      className={`glass-card p-4 hover:bg-white/15 transition-all duration-200 cursor-pointer ${
        isExpanded ? 'space-y-4' : 'space-y-3'
      }`}
      onClick={onClick}
    >
      {/* Header */}
      <div className="flex items-start justify-between">
        <div className="flex items-center space-x-2">
          <img 
            src={recommendation.image_url} 
            alt={recommendation.title}
            className="w-10 h-10 rounded-full object-cover"
          />
          <div>
            <h3 className="text-white font-bold text-sm">{recommendation.title}</h3>
            <p className="text-white/60 text-xs flex items-center">
              <MapPin className="h-3 w-3 mr-1" />
              {recommendation.location}
            </p>
          </div>
        </div>
        
        <div className="flex items-center space-x-2">
          <div className="flex items-center text-accent text-xs font-bold">
            <TrendingUp className="h-3 w-3 mr-1" />
            {recommendation.trend_score}%
          </div>
          <button className="text-white/60 hover:text-pink-400 transition-colors">
            <Heart className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Description */}
      {isExpanded && (
        <p className="text-white/80 text-sm leading-relaxed">
          {recommendation.description}
        </p>
      )}

      {/* Vibe Tags */}
      <div className="flex flex-wrap gap-1">
        {recommendation.vibe_tags.slice(0, isExpanded ? 5 : 3).map((tag) => (
          <VibeTag key={tag} tag={tag} />
        ))}
      </div>

      {/* Expanded content */}
      {isExpanded && (
        <>
          <div className="flex items-center justify-between text-xs text-white/60">
            <div className="flex items-center">
              <Clock className="h-3 w-3 mr-1" />
              {new Date(recommendation.timestamp).toLocaleTimeString()}
            </div>
            <a 
              href={recommendation.social_media_url}
              className="text-accent hover:text-accent/80 transition-colors"
              onClick={(e) => e.stopPropagation()}
            >
              View on Social →
            </a>
          </div>
          
          <button className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-2 rounded-lg text-sm font-medium hover:from-purple-700 hover:to-pink-700 transition-colors">
            Get Directions
          </button>
        </>
      )}
    </div>
  );
}
