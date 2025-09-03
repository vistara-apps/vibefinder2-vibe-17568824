import { supabase } from '../api/supabase';
import { Recommendation } from '@/app/types';
import { mockRecommendations } from '@/app/data/mockData';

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
    // For now, we'll use mock data
    
    // Filter recommendations based on selected filters
    let filteredRecommendations = [...mockRecommendations];
    
    if (filters.vibe_tags && filters.vibe_tags.length > 0) {
      filteredRecommendations = filteredRecommendations.filter(rec =>
        rec.vibe_tags.some(tag => filters.vibe_tags!.includes(tag))
      );
    }
    
    if (filters.min_trend_score) {
      filteredRecommendations = filteredRecommendations.filter(rec =>
        rec.trend_score >= filters.min_trend_score!
      );
    }
    
    // Filter by location
    filteredRecommendations = filteredRecommendations.filter(rec =>
      rec.location.toLowerCase().includes(location.toLowerCase())
    );
    
    // Sort by trend score (descending)
    filteredRecommendations.sort((a, b) => b.trend_score - a.trend_score);
    
    // Limit results
    return filteredRecommendations.slice(0, limit);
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
    const { data: user } = await supabase
      .from('users')
      .select('*')
      .eq('userId', userId)
      .single();
    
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
    const { data: savedRecommendations } = await supabase
      .from('saved_recommendations')
      .select('recommendationId')
      .eq('userId', userId);
    
    // Get full recommendation objects for saved recommendations
    const savedRecommendationIds = savedRecommendations?.map(rec => rec.recommendationId) || [];
    const savedRecommendationObjects = mockRecommendations.filter(rec =>
      savedRecommendationIds.includes(rec.recommendationId)
    );
    
    // Extract vibe tags from saved recommendations
    const savedVibeTags = savedRecommendationObjects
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

// Save recommendation
export async function saveRecommendation(userId: string, recommendationId: string) {
  try {
    const { data, error } = await supabase
      .from('saved_recommendations')
      .insert({
        userId,
        recommendationId,
      });
    
    if (error) {
      throw error;
    }
    
    return data;
  } catch (error) {
    console.error('Error saving recommendation:', error);
    throw error;
  }
}

// Get saved recommendations
export async function getSavedRecommendations(userId: string) {
  try {
    const { data: savedRecommendations, error } = await supabase
      .from('saved_recommendations')
      .select('recommendationId')
      .eq('userId', userId);
    
    if (error) {
      throw error;
    }
    
    // Get full recommendation objects for saved recommendations
    const savedRecommendationIds = savedRecommendations.map(rec => rec.recommendationId);
    
    // In a real implementation, this would query the database
    // For now, we'll use mock data
    const recommendations = mockRecommendations.filter(rec =>
      savedRecommendationIds.includes(rec.recommendationId)
    );
    
    return recommendations;
  } catch (error) {
    console.error('Error getting saved recommendations:', error);
    throw error;
  }
}

// Record user interaction
export async function recordInteraction(
  userId: string,
  recommendationId: string,
  interactionType: 'view' | 'like' | 'share'
) {
  try {
    const { data, error } = await supabase
      .from('user_interactions')
      .insert({
        userId,
        recommendationId,
        interaction_type: interactionType,
      });
    
    if (error) {
      throw error;
    }
    
    return data;
  } catch (error) {
    console.error('Error recording interaction:', error);
    throw error;
  }
}

