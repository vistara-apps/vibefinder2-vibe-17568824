'use client';

import { useState, useEffect } from 'react';
import { vibeFilters } from '../data/mockData';

interface FilterPanelProps {
  onFilterChange: (filters: string[]) => void;
}

export function FilterPanel({ onFilterChange }: FilterPanelProps) {
  const [selectedFilters, setSelectedFilters] = useState<string[]>([]);
  const [expanded, setExpanded] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [distanceFilter, setDistanceFilter] = useState<number>(10); // km
  const [minTrendScore, setMinTrendScore] = useState<number>(0);
  
  // Filter the vibe tags based on search query
  const filteredVibeTags = searchQuery
    ? vibeFilters.filter(tag => 
        tag.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : vibeFilters;
  
  // Update parent component when filters change
  useEffect(() => {
    onFilterChange(selectedFilters);
  }, [selectedFilters, onFilterChange]);
  
  const handleFilterToggle = (filter: string) => {
    setSelectedFilters(prev => 
      prev.includes(filter)
        ? prev.filter(f => f !== filter)
        : [...prev, filter]
    );
  };
  
  const handleClearFilters = () => {
    setSelectedFilters([]);
    setSearchQuery('');
    setDistanceFilter(10);
    setMinTrendScore(0);
  };
  
  const handleDistanceChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setDistanceFilter(parseInt(e.target.value));
  };
  
  const handleTrendScoreChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setMinTrendScore(parseInt(e.target.value));
  };

  return (
    <div className="glass-card p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-white font-bold">Filters</h3>
        <button
          onClick={() => setExpanded(!expanded)}
          className="text-white/60 hover:text-white"
        >
          {expanded ? '−' : '+'}
        </button>
      </div>
      
      {expanded && (
        <>
          <div className="mb-6">
            <div className="relative mb-4">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search vibes..."
                className="w-full bg-white/10 border border-white/20 rounded-md pl-10 pr-4 py-2 text-white placeholder-white/40"
              />
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-white/40"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            </div>
            
            <div className="flex flex-wrap gap-2 mb-4">
              {filteredVibeTags.map((tag) => (
                <button
                  key={tag}
                  onClick={() => handleFilterToggle(tag)}
                  className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
                    selectedFilters.includes(tag)
                      ? 'bg-accent text-white'
                      : 'bg-white/10 text-white/70 hover:bg-white/20'
                  }`}
                >
                  {tag}
                </button>
              ))}
              
              {filteredVibeTags.length === 0 && (
                <p className="text-white/40 text-sm">No matching vibes found</p>
              )}
            </div>
            
            <div className="space-y-4 mb-4">
              <div>
                <label className="flex items-center justify-between text-white text-sm mb-2">
                  <span>Distance: {distanceFilter} km</span>
                  <span className="text-white/60">{distanceFilter === 50 ? 'Any' : `${distanceFilter} km`}</span>
                </label>
                <input
                  type="range"
                  min="1"
                  max="50"
                  value={distanceFilter}
                  onChange={handleDistanceChange}
                  className="w-full accent-accent"
                />
              </div>
              
              <div>
                <label className="flex items-center justify-between text-white text-sm mb-2">
                  <span>Trending Score: {minTrendScore}+</span>
                  <span className="text-white/60">{minTrendScore === 0 ? 'Any' : `${minTrendScore}+`}</span>
                </label>
                <input
                  type="range"
                  min="0"
                  max="95"
                  step="5"
                  value={minTrendScore}
                  onChange={handleTrendScoreChange}
                  className="w-full accent-accent"
                />
              </div>
            </div>
            
            <div className="flex items-center justify-between">
              <span className="text-white/60 text-sm">
                {selectedFilters.length} filters applied
              </span>
              
              <button
                onClick={handleClearFilters}
                className="text-accent hover:text-accent/80 text-sm"
              >
                Clear All
              </button>
            </div>
          </div>
          
          <div className="pt-4 border-t border-white/10">
            <button className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-2 rounded-lg text-sm font-medium hover:from-purple-700 hover:to-pink-700 transition-colors">
              Apply Filters
            </button>
          </div>
        </>
      )}
    </div>
  );
}

