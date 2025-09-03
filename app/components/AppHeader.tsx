'use client';

import { useState } from 'react';
import { useAuth } from '../lib/auth/useAuth';
import Link from 'next/link';

interface AppHeaderProps {
  currentLocation?: string;
  onLocationChange?: (location: string) => void;
}

export function AppHeader({
  currentLocation = 'New York',
  onLocationChange,
}: AppHeaderProps) {
  const { user, signOut } = useAuth();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLocationDropdownOpen, setIsLocationDropdownOpen] = useState(false);
  
  const popularLocations = [
    'New York',
    'Los Angeles',
    'San Francisco',
    'Chicago',
    'Miami',
  ];
  
  const handleLocationSelect = (location: string) => {
    if (onLocationChange) {
      onLocationChange(location);
    }
    setIsLocationDropdownOpen(false);
  };
  
  return (
    <header className="glass-card p-4 sticky top-0 z-50">
      <div className="flex items-center justify-between">
        <div className="flex items-center">
          <Link href="/" className="text-white font-bold text-xl mr-6">
            VibeFinder
          </Link>
          
          <div className="relative">
            <button
              onClick={() => setIsLocationDropdownOpen(!isLocationDropdownOpen)}
              className="flex items-center space-x-1 text-white hover:text-white/80 transition-colors"
            >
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
                  d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                />
              </svg>
              <span>{currentLocation}</span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className={`h-4 w-4 transition-transform ${
                  isLocationDropdownOpen ? 'rotate-180' : ''
                }`}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </button>
            
            {isLocationDropdownOpen && (
              <div className="absolute top-full left-0 mt-2 w-48 bg-white/10 backdrop-blur-lg border border-white/20 rounded-lg shadow-lg overflow-hidden">
                <div className="p-2">
                  <input
                    type="text"
                    placeholder="Search locations..."
                    className="w-full bg-white/10 border border-white/20 rounded-md px-3 py-1 text-white text-sm placeholder-white/40"
                  />
                </div>
                
                <div className="max-h-60 overflow-y-auto">
                  {popularLocations.map((location) => (
                    <button
                      key={location}
                      onClick={() => handleLocationSelect(location)}
                      className={`w-full text-left px-4 py-2 text-sm transition-colors ${
                        location === currentLocation
                          ? 'bg-accent text-white'
                          : 'text-white hover:bg-white/10'
                      }`}
                    >
                      {location}
                    </button>
                  ))}
                </div>
                
                <div className="p-2 border-t border-white/10">
                  <button
                    onClick={() => {
                      // In a real implementation, this would get the user's current location
                      handleLocationSelect('Current Location');
                    }}
                    className="w-full flex items-center justify-center space-x-1 text-accent hover:text-accent/80 text-sm py-1"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-4 w-4"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <circle cx="12" cy="12" r="10" />
                      <circle cx="12" cy="12" r="3" />
                    </svg>
                    <span>Use My Location</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
        
        <div className="flex items-center space-x-4">
          <nav className="hidden md:flex items-center space-x-6">
            <Link href="/" className="text-white hover:text-white/80 transition-colors">
              Explore
            </Link>
            <Link href="/saved" className="text-white hover:text-white/80 transition-colors">
              Saved
            </Link>
            <Link href="/profile" className="text-white hover:text-white/80 transition-colors">
              Profile
            </Link>
          </nav>
          
          {user ? (
            <div className="relative">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="w-8 h-8 bg-accent rounded-full flex items-center justify-center text-white font-medium"
              >
                {user.email?.charAt(0).toUpperCase() || 'U'}
              </button>
              
              {isMenuOpen && (
                <div className="absolute top-full right-0 mt-2 w-48 bg-white/10 backdrop-blur-lg border border-white/20 rounded-lg shadow-lg overflow-hidden">
                  <div className="p-3 border-b border-white/10">
                    <p className="text-white font-medium">{user.email}</p>
                    <p className="text-white/60 text-sm">Free Plan</p>
                  </div>
                  
                  <div>
                    <Link
                      href="/profile"
                      className="block px-4 py-2 text-white hover:bg-white/10 transition-colors"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      Profile Settings
                    </Link>
                    <Link
                      href="/saved"
                      className="block px-4 py-2 text-white hover:bg-white/10 transition-colors"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      Saved Spots
                    </Link>
                    <button
                      onClick={() => {
                        signOut();
                        setIsMenuOpen(false);
                      }}
                      className="block w-full text-left px-4 py-2 text-white hover:bg-white/10 transition-colors"
                    >
                      Sign Out
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <Link
              href="/signin"
              className="bg-accent hover:bg-accent/80 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors"
            >
              Sign In
            </Link>
          )}
          
          <button
            className="md:hidden text-white"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>
        </div>
      </div>
      
      {isMenuOpen && (
        <div className="mt-4 md:hidden">
          <nav className="flex flex-col space-y-2">
            <Link
              href="/"
              className="text-white hover:bg-white/10 px-3 py-2 rounded-md transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              Explore
            </Link>
            <Link
              href="/saved"
              className="text-white hover:bg-white/10 px-3 py-2 rounded-md transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              Saved
            </Link>
            <Link
              href="/profile"
              className="text-white hover:bg-white/10 px-3 py-2 rounded-md transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              Profile
            </Link>
            
            {user && (
              <button
                onClick={() => {
                  signOut();
                  setIsMenuOpen(false);
                }}
                className="text-white hover:bg-white/10 px-3 py-2 rounded-md text-left transition-colors"
              >
                Sign Out
              </button>
            )}
          </nav>
        </div>
      )}
    </header>
  );
}

