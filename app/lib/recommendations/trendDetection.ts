import { Recommendation } from '@/app/types';

// Analyze trend patterns
export function analyzeTrendPatterns(recommendations: Recommendation[]) {
  // Count occurrences of each vibe tag
  const vibeCounts: Record<string, number> = {};
  
  recommendations.forEach(rec => {
    rec.vibe_tags.forEach(tag => {
      vibeCounts[tag] = (vibeCounts[tag] || 0) + 1;
    });
  });
  
  // Sort vibe tags by count (descending)
  const sortedVibes = Object.entries(vibeCounts)
    .sort(([_, countA], [__, countB]) => countB - countA);
  
  // Get top 3 trending vibes
  const topVibes = sortedVibes.slice(0, 3).map(([vibe]) => vibe);
  
  // In a real implementation, we would compare with historical data
  // For now, we'll use mock data for rising and falling trends
  const risingTrends = ['Rooftop', 'Jazz', 'Content Creation'];
  const fallingTrends = ['Speakeasy'];
  
  return {
    topVibes,
    risingTrends,
    fallingTrends,
    trendingCount: recommendations.length,
  };
}

// Calculate trend score
export function calculateTrendScore(
  likes: number,
  comments: number,
  shares: number,
  views: number,
  recency: number // hours since posted (0-48)
) {
  // Normalize recency (0-1, where 1 is most recent)
  const recencyFactor = Math.max(0, 1 - recency / 48);
  
  // Calculate engagement rate (0-1)
  const totalEngagement = likes + comments * 2 + shares * 3;
  const engagementRate = Math.min(1, totalEngagement / (views || 1));
  
  // Calculate trend score (0-100)
  const trendScore = Math.round(
    (engagementRate * 0.7 + recencyFactor * 0.3) * 100
  );
  
  return trendScore;
}

