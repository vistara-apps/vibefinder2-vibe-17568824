// User type
export interface User {
  userId: string;
  preferences: string[];
  saved_locations: string[];
  onboarding_complete: boolean;
  created_at?: string;
  updated_at?: string;
}

// Recommendation type
export interface Recommendation {
  recommendationId: string;
  title: string;
  description: string;
  venue_name: string;
  location: string;
  social_media_url: string;
  trend_score: number;
  vibe_tags: string[];
  image_url: string;
  video_url?: string;
  timestamp: string;
  latitude: number;
  longitude: number;
  personalizedScore?: number;
  created_at?: string;
  updated_at?: string;
}

// Venue type
export interface Venue {
  venueId: string;
  name: string;
  address: string;
  latitude: number;
  longitude: number;
  categories: string[];
  created_at?: string;
  updated_at?: string;
}

// SavedRecommendation type
export interface SavedRecommendation {
  id: string;
  userId: string;
  recommendationId: string;
  created_at?: string;
}

// UserInteraction type
export interface UserInteraction {
  id: string;
  userId: string;
  recommendationId: string;
  interaction_type: 'view' | 'like' | 'share';
  created_at?: string;
}

// Filter type
export interface Filter {
  vibe_tags?: string[];
  min_trend_score?: number;
  max_distance?: number;
  location?: string;
}

// Database schema type
export interface Database {
  public: {
    Tables: {
      users: {
        Row: User;
        Insert: Omit<User, 'created_at' | 'updated_at'>;
        Update: Partial<Omit<User, 'created_at' | 'updated_at'>>;
      };
      venues: {
        Row: Venue;
        Insert: Omit<Venue, 'created_at' | 'updated_at'>;
        Update: Partial<Omit<Venue, 'created_at' | 'updated_at'>>;
      };
      recommendations: {
        Row: Recommendation;
        Insert: Omit<Recommendation, 'created_at' | 'updated_at'>;
        Update: Partial<Omit<Recommendation, 'created_at' | 'updated_at'>>;
      };
      saved_recommendations: {
        Row: SavedRecommendation;
        Insert: Omit<SavedRecommendation, 'id' | 'created_at'>;
        Update: Partial<Omit<SavedRecommendation, 'id' | 'created_at'>>;
      };
      user_interactions: {
        Row: UserInteraction;
        Insert: Omit<UserInteraction, 'id' | 'created_at'>;
        Update: Partial<Omit<UserInteraction, 'id' | 'created_at'>>;
      };
    };
  };
}

