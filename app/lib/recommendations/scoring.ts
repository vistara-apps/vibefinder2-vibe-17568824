import { Recommendation } from '../../types';

/**
 * Calculate a recommendation score based on various factors
 */
export function calculateScore(
  recommendation: Recommendation,
  options: {
    userPreferences?: string[];
    userLocation?: { latitude: number; longitude: number };
    currentTime?: Date;
  } = {}
): number {
  const { userPreferences, userLocation, currentTime = new Date() } = options;
  
  // Base score is the trend score
  let score = recommendation.trend_score;
  
  // Adjust score based on user preferences if available
  if (userPreferences && userPreferences.length > 0) {
    const preferenceMatch = recommendation.vibe_tags.filter(tag => 
      userPreferences.includes(tag)
    ).length;
    
    // Boost score based on preference matches (up to 20 points)
    score += preferenceMatch * 5;
  }
  
  // Adjust score based on distance if user location is available
  if (userLocation) {
    const distance = calculateDistance(
      userLocation.latitude,
      userLocation.longitude,
      recommendation.latitude,
      recommendation.longitude
    );
    
    // Closer locations get a higher score boost
    // Within 1km: +15 points
    // 1-3km: +10 points
    // 3-5km: +5 points
    // >5km: no boost
    if (distance < 1) {
      score += 15;
    } else if (distance < 3) {
      score += 10;
    } else if (distance < 5) {
      score += 5;
    }
  }
  
  // Adjust score based on recency
  const recommendationTime = new Date(recommendation.timestamp);
  const hoursDiff = (currentTime.getTime() - recommendationTime.getTime()) / (1000 * 60 * 60);
  
  // Newer recommendations get a higher score boost
  // <6 hours: +15 points
  // 6-24 hours: +10 points
  // 1-3 days: +5 points
  // >3 days: no boost
  if (hoursDiff < 6) {
    score += 15;
  } else if (hoursDiff < 24) {
    score += 10;
  } else if (hoursDiff < 72) {
    score += 5;
  }
  
  // Cap score at 100
  return Math.min(score, 100);
}

/**
 * Calculate distance between two points in kilometers
 */
function calculateDistance(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
): number {
  const R = 6371; // Radius of the earth in km
  const dLat = deg2rad(lat2 - lat1);
  const dLon = deg2rad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(deg2rad(lat1)) * Math.cos(deg2rad(lat2)) *
    Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  const d = R * c; // Distance in km
  return d;
}

/**
 * Convert degrees to radians
 */
function deg2rad(deg: number): number {
  return deg * (Math.PI / 180);
}

export default {
  calculateScore,
};

