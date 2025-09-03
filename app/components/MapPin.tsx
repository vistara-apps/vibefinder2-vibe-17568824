'use client';

import { Recommendation, MapPinVariant } from '../types';

interface MapPinProps {
  recommendation: Recommendation;
  position: { x: number; y: number };
  variant: MapPinVariant;
  onClick: () => void;
}

export function MapPin({ recommendation, position, variant, onClick }: MapPinProps) {
  return (
    <div
      className={`absolute map-pin ${variant} cursor-pointer transform -translate-x-1/2 -translate-y-1/2`}
      style={{ left: `${position.x}px`, top: `${position.y}px` }}
      onClick={onClick}
      title={recommendation.title}
    >
      {Math.round(recommendation.trend_score)}
    </div>
  );
}
