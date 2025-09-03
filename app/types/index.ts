export interface User {
  userId: string;
  preferences: string[];
  saved_locations: string[];
  onboarding_complete: boolean;
}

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
}

export interface Venue {
  venueId: string;
  name: string;
  address: string;
  latitude: number;
  longitude: number;
  categories: string[];
}

export type RecommendationCardVariant = 'expanded' | 'collapsed';
export type MapPinVariant = 'active' | 'inactive';
