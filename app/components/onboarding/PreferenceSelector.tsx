'use client';

import { vibeFilters } from '@/app/data/mockData';

interface PreferenceSelectorProps {
  selectedPreferences: string[];
  onChange: (preferences: string[]) => void;
}

export function PreferenceSelector({
  selectedPreferences,
  onChange,
}: PreferenceSelectorProps) {
  const handleTogglePreference = (preference: string) => {
    const newPreferences = selectedPreferences.includes(preference)
      ? selectedPreferences.filter(p => p !== preference)
      : [...selectedPreferences, preference];
    
    onChange(newPreferences);
  };

  return (
    <div>
      <h2 className="text-3xl font-bold text-white mb-4">What's Your Vibe?</h2>
      <p className="text-white/80 mb-8">
        Select the vibes you're interested in to get personalized recommendations.
        You can always change these later.
      </p>
      
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-6">
        {vibeFilters.map((vibe) => (
          <button
            key={vibe}
            onClick={() => handleTogglePreference(vibe)}
            className={`p-4 rounded-lg text-center transition-all ${
              selectedPreferences.includes(vibe)
                ? 'bg-accent text-white scale-105 shadow-lg'
                : 'bg-white/10 text-white/70 hover:bg-white/20'
            }`}
          >
            <span className="block font-medium">{vibe}</span>
          </button>
        ))}
      </div>
      
      <div className="text-white/60 text-sm">
        Selected: {selectedPreferences.length} / {vibeFilters.length}
      </div>
    </div>
  );
}

