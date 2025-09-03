'use client';

import { useState } from 'react';
import { ChevronDown, Filter } from 'lucide-react';
import { vibeFilters } from '../data/mockData';
import { VibeTag } from './VibeTag';

interface FilterPanelProps {
  onFilterChange: (filters: string[]) => void;
}

export function FilterPanel({ onFilterChange }: FilterPanelProps) {
  const [activeFilters, setActiveFilters] = useState<string[]>([]);
  const [isExpanded, setIsExpanded] = useState(false);

  const handleFilterToggle = (filter: string) => {
    const newFilters = activeFilters.includes(filter)
      ? activeFilters.filter(f => f !== filter)
      : [...activeFilters, filter];
    
    setActiveFilters(newFilters);
    onFilterChange(newFilters);
  };

  const clearFilters = () => {
    setActiveFilters([]);
    onFilterChange([]);
  };

  return (
    <div className="glass-card p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-white font-bold flex items-center">
          <Filter className="h-4 w-4 mr-2" />
          Vibe Filters
        </h3>
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="text-white/60 hover:text-white transition-colors"
        >
          <ChevronDown className={`h-4 w-4 transition-transform ${isExpanded ? 'rotate-180' : ''}`} />
        </button>
      </div>

      <div className={`space-y-3 ${isExpanded ? 'block' : 'hidden'}`}>
        <div className="flex flex-wrap gap-2">
          {vibeFilters.map((filter) => (
            <VibeTag
              key={filter}
              tag={filter}
              isActive={activeFilters.includes(filter)}
              onClick={() => handleFilterToggle(filter)}
            />
          ))}
        </div>

        {activeFilters.length > 0 && (
          <button
            onClick={clearFilters}
            className="text-accent text-sm hover:text-accent/80 transition-colors"
          >
            Clear all filters
          </button>
        )}
      </div>

      {/* Quick stats when collapsed */}
      {!isExpanded && (
        <div className="text-white/60 text-sm">
          {activeFilters.length > 0 ? (
            <span>{activeFilters.length} filter{activeFilters.length !== 1 ? 's' : ''} active</span>
          ) : (
            <span>No filters applied</span>
          )}
        </div>
      )}
    </div>
  );
}
