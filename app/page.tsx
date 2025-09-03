'use client';

import { useState, useEffect } from 'react';
import { AppHeader } from './components/AppHeader';
import { InteractiveMap } from './components/InteractiveMap';
import { RecommendationCard } from './components/RecommendationCard';
import { FilterPanel } from './components/FilterPanel';
import { StatsPanel } from './components/StatsPanel';
import { mockRecommendations } from './data/mockData';
import { Recommendation } from './types';

export default function Home() {
  const [selectedRecommendation, setSelectedRecommendation] = useState<Recommendation | null>(null);
  const [filteredRecommendations, setFilteredRecommendations] = useState<Recommendation[]>(mockRecommendations);
  const [activeFilters, setActiveFilters] = useState<string[]>([]);

  useEffect(() => {
    // Filter recommendations based on active filters
    if (activeFilters.length === 0) {
      setFilteredRecommendations(mockRecommendations);
    } else {
      const filtered = mockRecommendations.filter(rec =>
        rec.vibe_tags.some(tag => activeFilters.includes(tag))
      );
      setFilteredRecommendations(filtered);
    }
  }, [activeFilters]);

  const handlePinClick = (recommendation: Recommendation) => {
    setSelectedRecommendation(recommendation);
  };

  const handleFilterChange = (filters: string[]) => {
    setActiveFilters(filters);
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900">
      <AppHeader />
      
      <div className="max-w-screen-xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content Area */}
          <div className="lg:col-span-2">
            {/* Hero Section */}
            <div className="mb-8">
              <h1 className="text-6xl font-extrabold gradient-text mb-4">
                VibeFinder
              </h1>
              <p className="text-white/80 text-lg mb-6 max-w-2xl">
                Dig your fire elle moods and spot any a by lime
                on your the clinical edanlentes stay to any the
                mentian and fysial locle mased.
              </p>
              <button className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-lg transition-colors duration-200">
                Start Exploring →
              </button>
            </div>

            {/* Interactive Map */}
            <div className="glass-card p-6 mb-8">
              <InteractiveMap 
                recommendations={filteredRecommendations}
                onPinClick={handlePinClick}
                selectedRecommendation={selectedRecommendation}
              />
            </div>

            {/* Recommendation Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredRecommendations.slice(0, 4).map((recommendation) => (
                <RecommendationCard
                  key={recommendation.recommendationId}
                  recommendation={recommendation}
                  variant="collapsed"
                  onClick={() => setSelectedRecommendation(recommendation)}
                />
              ))}
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            <FilterPanel onFilterChange={handleFilterChange} />
            <StatsPanel recommendations={filteredRecommendations} />
            
            {selectedRecommendation && (
              <div className="glass-card p-6">
                <h3 className="text-white font-bold mb-4">Selected Spot</h3>
                <RecommendationCard
                  recommendation={selectedRecommendation}
                  variant="expanded"
                />
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
