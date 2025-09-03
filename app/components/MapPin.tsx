'use client';

import { Recommendation } from '../types';

interface MapPinProps {
  recommendation: Recommendation;
  position: { x: number; y: number };
  variant: 'active' | 'inactive';
  onClick: () => void;
}

export function MapPin({
  recommendation,
  position,
  variant,
  onClick,
}: MapPinProps) {
  const isActive = variant === 'active';
  
  return (
    <div
      className="absolute transform -translate-x-1/2 -translate-y-full cursor-pointer transition-all duration-300"
      style={{
        left: `${position.x}px`,
        top: `${position.y}px`,
        zIndex: isActive ? 10 : 1,
        transform: `translate(-50%, -100%) scale(${isActive ? 1.2 : 1})`,
      }}
      onClick={onClick}
    >
      <div className="flex flex-col items-center">
        {isActive && (
          <div className="mb-2 px-3 py-1 bg-white rounded-full text-xs font-medium text-primary shadow-lg whitespace-nowrap">
            {recommendation.title}
          </div>
        )}
        
        <div
          className={`w-6 h-6 rounded-full flex items-center justify-center ${
            isActive
              ? 'bg-accent shadow-lg shadow-accent/30'
              : 'bg-purple-500 shadow-md'
          }`}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-3 w-3 text-white"
            viewBox="0 0 24 24"
            fill="currentColor"
          >
            <path
              fillRule="evenodd"
              d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"
              clipRule="evenodd"
            />
          </svg>
        </div>
        
        <div
          className={`w-2 h-2 rounded-full mt-1 ${
            isActive ? 'bg-accent animate-ping' : 'bg-purple-500/50'
          }`}
        />
      </div>
    </div>
  );
}

