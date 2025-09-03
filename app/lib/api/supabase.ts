import { createClient } from '@supabase/supabase-js';
import { Database, Recommendation, User } from '../../types';
import { mockRecommendations, mockUser } from '../../data/mockData';

// Initialize Supabase client
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

export const supabase = createClient<Database>(supabaseUrl, supabaseAnonKey);

// Get recommendations
async function getRecommendations({
  limit = 10,
  filters = {},
}: {
  limit?: number;
  filters?: {
    location?: string;
    vibe_tags?: string[];
    min_trend_score?: number;
  };
}) {
  try {
    // In a real implementation, this would query the database
    // For now, we'll use mock data
    
    // Apply filters
    let filteredRecommendations = [...mockRecommendations];
    
    if (filters.location) {
      filteredRecommendations = filteredRecommendations.filter(rec =>
        rec.location.toLowerCase().includes(filters.location!.toLowerCase())
      );
    }
    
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
    
    // Sort by trend score (descending)
    filteredRecommendations.sort((a, b) => b.trend_score - a.trend_score);
    
    // Limit results
    return filteredRecommendations.slice(0, limit);
  } catch (error) {
    console.error('Error getting recommendations:', error);
    throw error;
  }
}

// Get recommendation by ID
async function getRecommendationById(recommendationId: string) {
  try {
    // In a real implementation, this would query the database
    // For now, we'll use mock data
    return mockRecommendations.find(rec => rec.recommendationId === recommendationId) || null;
  } catch (error) {
    console.error('Error getting recommendation by ID:', error);
    throw error;
  }
}

// Get user profile
async function getUserProfile(userId: string) {
  try {
    // In a real implementation, this would query the database
    // For now, we'll use mock data
    return mockUser;
  } catch (error) {
    console.error('Error getting user profile:', error);
    throw error;
  }
}

// Save recommendation
async function saveRecommendation(userId: string, recommendationId: string) {
  try {
    // In a real implementation, this would insert into the database
    // For now, we'll just return success
    return { success: true };
  } catch (error) {
    console.error('Error saving recommendation:', error);
    throw error;
  }
}

// Get saved recommendations
async function getSavedRecommendations(userId: string) {
  try {
    // In a real implementation, this would query the database
    // For now, we'll use mock data (first 3 recommendations)
    return mockRecommendations.slice(0, 3);
  } catch (error) {
    console.error('Error getting saved recommendations:', error);
    throw error;
  }
}

// Update user profile
async function updateUserProfile(userId: string, updates: Partial<User>) {
  try {
    // In a real implementation, this would update the database
    // For now, we'll just return success
    return { success: true };
  } catch (error) {
    console.error('Error updating user profile:', error);
    throw error;
  }
}

export default {
  getRecommendations,
  getRecommendationById,
  getUserProfile,
  saveRecommendation,
  getSavedRecommendations,
  updateUserProfile,
};

