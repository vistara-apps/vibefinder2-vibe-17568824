'use client';

import { useState, useEffect } from 'react';
import { useAuth } from './lib/auth/useAuth';
import { AppHeader } from './components/AppHeader';
import { InteractiveMap } from './components/InteractiveMap';
import { FilterPanel } from './components/FilterPanel';
import { RecommendationCard } from './components/RecommendationCard';
import { StatsPanel } from './components/StatsPanel';
import { OnboardingFlow } from './components/onboarding/OnboardingFlow';
import { Recommendation } from './types';
import { mockRecommendations } from './data/mockData';
import { analyzeTrendPatterns } from './lib/recommendations/trendDetection';

export default function Home() {
  const { user, profile, isLoading } = useAuth();
  const [currentLocation, setCurrentLocation] = useState('New York');
  const [recommendations, setRecommendations] = useState<Recommendation[]>([]);
  const [selectedRecommendation, setSelectedRecommendation] = useState<Recommendation | null>(null);
  const [selectedFilters, setSelectedFilters] = useState<string[]>([]);
  const [isLoadingRecommendations, setIsLoadingRecommendations] = useState(true);
  
  // Get trend stats
  const trendStats = {
    trendingCount: recommendations.length,
    risingTrends: ['Rooftop', 'Jazz', 'Content Creation'],
    fallingTrends: ['Speakeasy'],
    userSavedCount: user ? 3 : undefined,
  };
  
  // Load recommendations
  useEffect(() => {
    const loadRecommendations = async () => {
      setIsLoadingRecommendations(true);
      
      try {
        // In a real implementation, this would call the API
        // For now, we'll use mock data
        
        // Filter recommendations based on selected filters
        let filteredRecommendations = [...mockRecommendations];
        
        if (selectedFilters.length > 0) {
          filteredRecommendations = filteredRecommendations.filter(rec =>
            rec.vibe_tags.some(tag => selectedFilters.includes(tag))
          );
        }
        
        // Filter by location
        filteredRecommendations = filteredRecommendations.filter(rec =>
          rec.location.toLowerCase().includes(currentLocation.toLowerCase())
        );
        
        // Sort by trend score (descending)
        filteredRecommendations.sort((a, b) => b.trend_score - a.trend_score);
        
        setRecommendations(filteredRecommendations);
        
        // Select the first recommendation by default
        if (filteredRecommendations.length > 0 && !selectedRecommendation) {
          setSelectedRecommendation(filteredRecommendations[0]);
        }
      } catch (error) {
        console.error('Error loading recommendations:', error);
      } finally {
        setIsLoadingRecommendations(false);
      }
    };
    
    loadRecommendations();
  }, [currentLocation, selectedFilters, selectedRecommendation]);
  
  // Handle filter change
  const handleFilterChange = (filters: string[]) => {
    setSelectedFilters(filters);
  };
  
  // Handle location change
  const handleLocationChange = (location: string) => {
    setCurrentLocation(location);
  };
  
  // Handle pin click
  const handlePinClick = (recommendation: Recommendation) => {
    setSelectedRecommendation(recommendation);
  };
  
  // Show onboarding if user is logged in but hasn't completed onboarding
  if (user && profile && !profile.onboarding_complete && !isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-primary to-purple-900">
        <AppHeader
          currentLocation={currentLocation}
          onLocationChange={handleLocationChange}
        />
        <main className="container mx-auto px-4 py-8">
          <OnboardingFlow />
        </main>
      </div>
    );
  }
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary to-purple-900">
      <AppHeader
        currentLocation={currentLocation}
        onLocationChange={handleLocationChange}
      />
      
      <main className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left column: Filters and Stats */}
          <div className="space-y-6">
            <FilterPanel onFilterChange={handleFilterChange} />
            <StatsPanel stats={trendStats} />
          </div>
          
          {/* Middle column: Map */}
          <div className="lg:col-span-2">
            <InteractiveMap
              recommendations={recommendations}
              onPinClick={handlePinClick}
              selectedRecommendation={selectedRecommendation}
            />
            
            {/* Selected recommendation */}
            {selectedRecommendation && (
              <div className="mt-6">
                <RecommendationCard
                  recommendation={selectedRecommendation}
                  variant="expanded"
                  onCollapse={() => setSelectedRecommendation(null)}
                />
              </div>
            )}
            
            {/* Recommendation list */}
            <div className="mt-6">
              <h3 className="text-white font-bold mb-4">Trending Now</h3>
              
              {isLoadingRecommendations ? (
                <div className="flex items-center justify-center py-12">
                  <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-white"></div>
                </div>
              ) : recommendations.length > 0 ? (
                <div className="space-y-4">
                  {recommendations
                    .filter(rec => rec.recommendationId !== selectedRecommendation?.recommendationId)
                    .slice(0, 5)
                    .map(recommendation => (
                      <RecommendationCard
                        key={recommendation.recommendationId}
                        recommendation={recommendation}
                        variant="collapsed"
                        onExpand={() => setSelectedRecommendation(recommendation)}
                      />
                    ))}
                </div>
              ) : (
                <div className="glass-card p-6 text-center">
                  <p className="text-white">No recommendations found for the selected filters.</p>
                  <button
                    onClick={() => setSelectedFilters([])}
                    className="mt-4 text-accent hover:underline"
                  >
                    Clear filters
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

