'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/app/lib/auth/useAuth';
import { vibeFilters } from '@/app/data/mockData';

export function OnboardingFlow() {
  const router = useRouter();
  const { updateProfile } = useAuth();
  
  const [step, setStep] = useState(1);
  const [selectedVibes, setSelectedVibes] = useState<string[]>([]);
  const [selectedLocations, setSelectedLocations] = useState<string[]>([]);
  const [isConnectingSocial, setIsConnectingSocial] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  
  const totalSteps = 3;
  
  const handleVibeToggle = (vibe: string) => {
    setSelectedVibes(prev => 
      prev.includes(vibe)
        ? prev.filter(v => v !== vibe)
        : [...prev, vibe]
    );
  };
  
  const handleLocationToggle = (location: string) => {
    setSelectedLocations(prev => 
      prev.includes(location)
        ? prev.filter(l => l !== location)
        : [...prev, location]
    );
  };
  
  const handleNext = () => {
    if (step < totalSteps) {
      setStep(step + 1);
    } else {
      handleComplete();
    }
  };
  
  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };
  
  const handleComplete = async () => {
    setIsLoading(true);
    
    try {
      await updateProfile({
        preferences: selectedVibes,
        saved_locations: selectedLocations,
        onboarding_complete: true,
      });
      
      router.push('/');
    } catch (error) {
      console.error('Error completing onboarding:', error);
    } finally {
      setIsLoading(false);
    }
  };
  
  return (
    <div className="max-w-2xl mx-auto">
      <div className="glass-card p-8">
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold text-white">
              {step === 1 && 'Welcome to VibeFinder!'}
              {step === 2 && 'Select Your Locations'}
              {step === 3 && 'Connect Your Social Accounts'}
            </h2>
            
            <div className="flex items-center space-x-1">
              {Array.from({ length: totalSteps }).map((_, i) => (
                <div
                  key={i}
                  className={`w-2 h-2 rounded-full ${
                    i + 1 === step
                      ? 'bg-accent'
                      : i + 1 < step
                      ? 'bg-white'
                      : 'bg-white/30'
                  }`}
                />
              ))}
            </div>
          </div>
          
          <p className="text-white/80">
            {step === 1 && 'Tell us what vibes you're looking for so we can personalize your recommendations.'}
            {step === 2 && 'Select the locations you're interested in exploring.'}
            {step === 3 && 'Connect your social accounts to get even more personalized recommendations.'}
          </p>
        </div>
        
        {step === 1 && (
          <div>
            <div className="mb-6">
              <h3 className="text-white font-medium mb-3">Select Your Vibes</h3>
              <div className="flex flex-wrap gap-2">
                {vibeFilters.map((vibe) => (
                  <button
                    key={vibe}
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
              
              {selectedVibes.length === 0 && (
                <p className="mt-2 text-white/60 text-sm">
                  Select at least one vibe to continue
                </p>
              )}
            </div>
          </div>
        )}
        
        {step === 2 && (
          <div>
            <div className="mb-6">
              <h3 className="text-white font-medium mb-3">Select Your Locations</h3>
              <div className="grid grid-cols-2 gap-2">
                {['New York', 'Los Angeles', 'Chicago', 'San Francisco', 'Miami', 'Austin'].map((location) => (
                  <button
                    key={location}
                    onClick={() => handleLocationToggle(location)}
                    className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                      selectedLocations.includes(location)
                        ? 'bg-accent text-white'
                        : 'bg-white/10 text-white/70 hover:bg-white/20'
                    }`}
                  >
                    {location}
                  </button>
                ))}
              </div>
              
              {selectedLocations.length === 0 && (
                <p className="mt-2 text-white/60 text-sm">
                  Select at least one location to continue
                </p>
              )}
            </div>
          </div>
        )}
        
        {step === 3 && (
          <div>
            <div className="mb-6">
              <h3 className="text-white font-medium mb-3">Connect Your Social Accounts</h3>
              <p className="text-white/60 mb-4">
                Connect your social accounts to get even more personalized recommendations based on your interests and activity.
              </p>
              
              <div className="space-y-3">
                <button
                  onClick={() => setIsConnectingSocial(true)}
                  className="w-full flex items-center justify-between bg-white/10 hover:bg-white/20 text-white p-4 rounded-lg transition-colors"
                >
                  <div className="flex items-center">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-6 w-6 mr-3 text-pink-400"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                    >
                      <path d="M12 2c2.717 0 3.056.01 4.122.06 1.065.05 1.79.217 2.428.465.66.254 1.216.598 1.772 1.153.509.5.902 1.105 1.153 1.772.247.637.415 1.363.465 2.428.047 1.066.06 1.405.06 4.122 0 2.717-.01 3.056-.06 4.122-.05 1.065-.218 1.79-.465 2.428a4.883 4.883 0 01-1.153 1.772c-.5.508-1.105.902-1.772 1.153-.637.247-1.363.415-2.428.465-1.066.047-1.405.06-4.122.06-2.717 0-3.056-.01-4.122-.06-1.065-.05-1.79-.218-2.428-.465a4.89 4.89 0 01-1.772-1.153 4.904 4.904 0 01-1.153-1.772c-.247-.637-.415-1.363-.465-2.428C2.013 15.056 2 14.717 2 12c0-2.717.01-3.056.06-4.122.05-1.066.217-1.79.465-2.428a4.88 4.88 0 011.153-1.772A4.897 4.897 0 015.45 2.525c.638-.247 1.362-.415 2.428-.465C8.944 2.013 9.283 2 12 2zm0 1.802c-2.67 0-2.986.01-4.04.059-.976.045-1.505.207-1.858.344-.466.182-.8.398-1.15.748-.35.35-.566.684-.748 1.15-.137.353-.3.882-.344 1.857-.048 1.055-.058 1.37-.058 4.04 0 2.67.01 2.986.058 4.04.045.976.207 1.505.344 1.858.182.466.399.8.748 1.15.35.35.684.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.04.058 2.67 0 2.987-.01 4.04-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.684.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.04 0-2.67-.01-2.986-.058-4.04-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.054-.048-1.37-.058-4.04-.058zm0 3.063a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 8.468a3.333 3.333 0 100-6.666 3.333 3.333 0 000 6.666zm6.538-8.469a1.2 1.2 0 11-2.4 0 1.2 1.2 0 012.4 0z" />
                    </svg>
                    <span>Instagram</span>
                  </div>
                  
                  <span className="text-white/60">Connect</span>
                </button>
                
                <button
                  onClick={() => setIsConnectingSocial(true)}
                  className="w-full flex items-center justify-between bg-white/10 hover:bg-white/20 text-white p-4 rounded-lg transition-colors"
                >
                  <div className="flex items-center">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-6 w-6 mr-3 text-black"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                    >
                      <path d="M21.543 7.104c.015.211.015.423.015.636 0 6.507-4.954 14.01-14.01 14.01v-.003A13.94 13.94 0 0 1 1 19.539a9.88 9.88 0 0 0 7.287-2.041 4.93 4.93 0 0 1-4.6-3.42 4.916 4.916 0 0 0 2.223-.084A4.926 4.926 0 0 1 1.96 9.167v-.062a4.887 4.887 0 0 0 2.235.616A4.928 4.928 0 0 1 2.8 3.3a13.98 13.98 0 0 0 10.15 5.145 4.929 4.929 0 0 1 8.39-4.49 9.868 9.868 0 0 0 3.128-1.196 4.941 4.941 0 0 1-2.165 2.724A9.828 9.828 0 0 0 24 4.555a10.019 10.019 0 0 1-2.457 2.549z" />
                    </svg>
                    <span>Twitter</span>
                  </div>
                  
                  <span className="text-white/60">Connect</span>
                </button>
                
                <button
                  onClick={() => setIsConnectingSocial(true)}
                  className="w-full flex items-center justify-between bg-white/10 hover:bg-white/20 text-white p-4 rounded-lg transition-colors"
                >
                  <div className="flex items-center">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-6 w-6 mr-3 text-red-500"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                    >
                      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                    </svg>
                    <span>TikTok</span>
                  </div>
                  
                  <span className="text-white/60">Connect</span>
                </button>
              </div>
              
              <p className="mt-4 text-white/60 text-sm">
                This step is optional. You can always connect your accounts later.
              </p>
            </div>
          </div>
        )}
        
        <div className="flex items-center justify-between mt-8">
          {step > 1 ? (
            <button
              onClick={handleBack}
              className="px-4 py-2 bg-white/10 hover:bg-white/20 text-white rounded-lg transition-colors"
            >
              Back
            </button>
          ) : (
            <div></div>
          )}
          
          <button
            onClick={handleNext}
            disabled={
              (step === 1 && selectedVibes.length === 0) ||
              (step === 2 && selectedLocations.length === 0) ||
              isLoading
            }
            className="px-6 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg font-medium hover:from-purple-700 hover:to-pink-700 transition-colors disabled:opacity-70 disabled:cursor-not-allowed"
          >
            {step === totalSteps
              ? isLoading
                ? 'Completing...'
                : 'Complete'
              : 'Next'}
          </button>
        </div>
      </div>
    </div>
  );
}

