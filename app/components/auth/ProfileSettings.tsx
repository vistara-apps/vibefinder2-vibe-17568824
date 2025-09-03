'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/app/lib/auth/useAuth';
import { vibeFilters } from '@/app/data/mockData';

export function ProfileSettings() {
  const { profile, updateProfile, signOut } = useAuth();
  const [selectedVibes, setSelectedVibes] = useState<string[]>([]);
  const [savedLocations, setSavedLocations] = useState<string[]>([]);
  const [newLocation, setNewLocation] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  // Initialize form with user profile data
  useEffect(() => {
    if (profile) {
      setSelectedVibes(profile.preferences || []);
      setSavedLocations(profile.saved_locations || []);
    }
  }, [profile]);

  const handleVibeToggle = (vibe: string) => {
    setSelectedVibes(prev => 
      prev.includes(vibe)
        ? prev.filter(v => v !== vibe)
        : [...prev, vibe]
    );
  };

  const handleAddLocation = () => {
    if (newLocation.trim() && !savedLocations.includes(newLocation.trim())) {
      setSavedLocations(prev => [...prev, newLocation.trim()]);
      setNewLocation('');
    }
  };

  const handleRemoveLocation = (location: string) => {
    setSavedLocations(prev => prev.filter(loc => loc !== location));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(false);
    setIsLoading(true);

    try {
      await updateProfile({
        preferences: selectedVibes,
        saved_locations: savedLocations,
      });
      setSuccess(true);
      
      // Reset success message after 3 seconds
      setTimeout(() => setSuccess(false), 3000);
    } catch (error: any) {
      setError(error.message || 'Failed to update profile');
    } finally {
      setIsLoading(false);
    }
  };

  if (!profile) {
    return (
      <div className="glass-card p-6">
        <p className="text-white">Loading profile...</p>
      </div>
    );
  }

  return (
    <div className="glass-card p-6">
      <h2 className="text-2xl font-bold text-white mb-6">Profile Settings</h2>
      
      {error && (
        <div className="bg-red-500/20 border border-red-500/50 text-white p-3 rounded-md mb-4">
          {error}
        </div>
      )}
      
      {success && (
        <div className="bg-green-500/20 border border-green-500/50 text-white p-3 rounded-md mb-4">
          Profile updated successfully!
        </div>
      )}
      
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <h3 className="text-lg font-semibold text-white mb-3">Your Vibe Preferences</h3>
          <p className="text-white/60 text-sm mb-4">
            Select the vibes you're interested in to get personalized recommendations.
          </p>
          
          <div className="flex flex-wrap gap-2">
            {vibeFilters.map((vibe) => (
              <button
                key={vibe}
                type="button"
                onClick={() => handleVibeToggle(vibe)}
                className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
                  selectedVibes.includes(vibe)
                    ? 'bg-accent text-white'
                    : 'bg-white/10 text-white/70 hover:bg-white/20'
                }`}
              >
                {vibe}
              </button>
            ))}
          </div>
        </div>
        
        <div>
          <h3 className="text-lg font-semibold text-white mb-3">Saved Locations</h3>
          <p className="text-white/60 text-sm mb-4">
            Add locations you frequently visit to get relevant recommendations.
          </p>
          
          <div className="flex mb-3">
            <input
              type="text"
              value={newLocation}
              onChange={(e) => setNewLocation(e.target.value)}
              className="flex-1 bg-white/10 border border-white/20 rounded-l-md px-4 py-2 text-white"
              placeholder="Add a location (e.g., New York)"
            />
            <button
              type="button"
              onClick={handleAddLocation}
              className="bg-accent px-4 py-2 rounded-r-md text-white font-medium"
            >
              Add
            </button>
          </div>
          
          <div className="space-y-2">
            {savedLocations.map((location) => (
              <div
                key={location}
                className="flex items-center justify-between bg-white/10 rounded-md px-4 py-2"
              >
                <span className="text-white">{location}</span>
                <button
                  type="button"
                  onClick={() => handleRemoveLocation(location)}
                  className="text-white/60 hover:text-white"
                >
                  &times;
                </button>
              </div>
            ))}
            
            {savedLocations.length === 0 && (
              <p className="text-white/40 text-sm">No saved locations yet.</p>
            )}
          </div>
        </div>
        
        <div className="flex justify-between pt-4">
          <button
            type="button"
            onClick={() => signOut()}
            className="px-4 py-2 bg-white/10 hover:bg-white/20 text-white rounded-md transition-colors"
          >
            Sign Out
          </button>
          
          <button
            type="submit"
            disabled={isLoading}
            className="px-6 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-md font-medium hover:from-purple-700 hover:to-pink-700 transition-colors disabled:opacity-50"
          >
            {isLoading ? 'Saving...' : 'Save Changes'}
          </button>
        </div>
      </form>
    </div>
  );
}

