import supabaseApi from './supabase';
import ensembleDataApi from './ensembleData';
import socialKitApi from './socialKit';
import openaiApi from './openai';
import googleMapsApi from './googleMaps';

// Get trending recommendations
export async function getTrendingRecommendations(
  location: string,
  limit: number = 10,
  filters: {
    vibe_tags?: string[];
    min_trend_score?: number;
  } = {}
) {
  try {
    // In a real implementation, this would call the API
    // For now, we'll use the mock data from the database
    return await supabaseApi.getRecommendations({
      limit,
      filters: {
        ...filters,
        location,
      },
    });
  } catch (error) {
    console.error('Error getting trending recommendations:', error);
    throw error;
  }
}

// Get personalized recommendations
export async function getPersonalizedRecommendations(
  userId: string,
  location: string,
  limit: number = 10,
  filters: {
    vibe_tags?: string[];
    min_trend_score?: number;
  } = {}
) {
  try {
    // Get user profile
    const user = await supabaseApi.getUserProfile(userId);
    
    if (!user) {
      throw new Error('User not found');
    }
    
    // Get trending recommendations as a base
    const recommendations = await getTrendingRecommendations(
      location,
      limit * 2,
      filters
    );
    
    // Get user's saved recommendations
    const savedRecommendations = await supabaseApi.getSavedRecommendations(userId);
    
    // Extract vibe tags from saved recommendations
    const savedVibeTags = savedRecommendations
      .flatMap(rec => rec.vibe_tags)
      .filter(Boolean);
    
    // Combine explicit preferences with implicit preferences from saved recommendations
    const combinedPreferences = [...new Set([...(user.preferences || []), ...savedVibeTags])];
    
    // Score recommendations based on user preferences
    const scoredRecommendations = recommendations.map(recommendation => {
      // Calculate preference match score (0-1)
      const preferenceMatchScore = combinedPreferences.length > 0
        ? recommendation.vibe_tags.filter(tag => 
            combinedPreferences.includes(tag)
          ).length / Math.max(recommendation.vibe_tags.length, 1)
        : 0;
      
      // Calculate personalized score (base trend score + preference boost)
      const personalizedScore = recommendation.trend_score + (preferenceMatchScore * 20);
      
      return {
        ...recommendation,
        personalizedScore,
      };
    });
    
    // Sort by personalized score (descending) and limit results
    return scoredRecommendations
      .sort((a, b) => (b.personalizedScore || 0) - (a.personalizedScore || 0))
      .slice(0, limit);
  } catch (error) {
    console.error('Error getting personalized recommendations:', error);
    throw error;
  }
}

export default {
  supabase: supabaseApi,
  ensembleData: ensembleDataApi,
  socialKit: socialKitApi,
  openai: openaiApi,
  googleMaps: googleMapsApi,
  getTrendingRecommendations,
  getPersonalizedRecommendations,
};

