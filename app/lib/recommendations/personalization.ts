import { Recommendation, User } from '../../types';
import { calculateScore } from './scoring';

/**
 * Personalize recommendations based on user preferences
 */
export function personalizeRecommendations(
  recommendations: Recommendation[],
  user: User,
  savedRecommendations: Recommendation[] = []
): Recommendation[] {
  // Extract user preferences
  const userPreferences = user.preferences || [];
  
  // Extract vibe tags from saved recommendations to enhance preferences
  const savedVibeTags = savedRecommendations
    .flatMap(rec => rec.vibe_tags)
    .filter(Boolean);
  
  // Combine explicit preferences with implicit preferences from saved recommendations
  const combinedPreferences = [...new Set([...userPreferences, ...savedVibeTags])];
  
  // Calculate personalized scores for each recommendation
  const scoredRecommendations = recommendations.map(recommendation => {
    const personalizedScore = calculateScore(recommendation, {
      userPreferences: combinedPreferences,
      // User location would be added here in a real implementation
    });
    
    return {
      ...recommendation,
      personalizedScore,
    };
  });
  
  // Sort by personalized score (descending)
  return scoredRecommendations
    .sort((a, b) => (b.personalizedScore || 0) - (a.personalizedScore || 0));
}

/**
 * Extract user preferences from interactions and saved recommendations
 */
export function extractUserPreferences(
  user: User,
  savedRecommendations: Recommendation[] = [],
  userInteractions: any[] = []
): string[] {
  // Start with explicit user preferences
  const preferences = [...(user.preferences || [])];
  
  // Extract vibe tags from saved recommendations
  const savedVibeTags = savedRecommendations
    .flatMap(rec => rec.vibe_tags)
    .filter(Boolean);
  
  // Count occurrences of each vibe tag
  const tagCounts: Record<string, number> = {};
  
  savedVibeTags.forEach(tag => {
    tagCounts[tag] = (tagCounts[tag] || 0) + 1;
  });
  
  // Add top vibe tags to preferences (those that appear more than once)
  Object.entries(tagCounts)
    .filter(([_, count]) => count > 1)
    .sort(([_, countA], [__, countB]) => countB - countA)
    .slice(0, 10)
    .forEach(([tag]) => {
      if (!preferences.includes(tag)) {
        preferences.push(tag);
      }
    });
  
  return preferences;
}

/**
 * Get recommended vibe tags for a user based on their preferences
 */
export function getRecommendedVibeTags(
  user: User,
  savedRecommendations: Recommendation[] = []
): string[] {
  // Extract current user preferences
  const currentPreferences = extractUserPreferences(user, savedRecommendations);
  
  // Define related vibe tags (in a real implementation, this would come from an AI model)
  const relatedVibeTags: Record<string, string[]> = {
    'Trendy': ['Hip', 'Exclusive', 'Nightlife'],
    'Cozy': ['Coffee', 'Romantic', 'Garden'],
    'Hip': ['Trendy', 'Content Creation', 'Rooftop'],
    'Romantic': ['Italian', 'Cozy', 'Garden'],
    'Exclusive': ['Trendy', 'Speakeasy', 'Rooftop'],
    'Nightlife': ['Trendy', 'Jazz', 'Speakeasy'],
    'Coffee': ['Cozy', 'Work-friendly', 'Organic'],
    'Italian': ['Romantic', 'Live Music'],
    'Jazz': ['Nightlife', 'Speakeasy', 'Live Music'],
    'Rooftop': ['Garden', 'Exclusive', 'Trendy'],
    'Garden': ['Organic', 'Rooftop', 'Cozy'],
    'Organic': ['Garden', 'Rooftop'],
    'Speakeasy': ['Jazz', 'Exclusive', 'Nightlife'],
    'Live Music': ['Jazz', 'Italian', 'Nightlife'],
    'Work-friendly': ['Coffee', 'Cozy'],
    'Content Creation': ['Hip', 'Trendy']
  };
  
  // Collect related tags based on current preferences
  const relatedTags = currentPreferences
    .flatMap(pref => relatedVibeTags[pref] || [])
    .filter(tag => !currentPreferences.includes(tag));
  
  // Return unique related tags
  return [...new Set(relatedTags)];
}

export default {
  personalizeRecommendations,
  extractUserPreferences,
  getRecommendedVibeTags,
};

