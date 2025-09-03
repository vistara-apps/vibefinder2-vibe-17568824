import { Recommendation } from '../types';

export const mockRecommendations: Recommendation[] = [
  {
    recommendationId: '1',
    title: 'G&T at Platform',
    description: 'Trendy cocktail bar with amazing city views and vibrant nightlife scene',
    venue_name: 'Platform Bar',
    location: 'Downtown',
    social_media_url: 'https://tiktok.com/@platformbar',
    trend_score: 92,
    vibe_tags: ['Trendy', 'Nightlife', 'Cocktails'],
    image_url: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=400&h=300&fit=crop',
    latitude: 40.7589,
    longitude: -73.9851,
    timestamp: '2024-01-15T20:00:00Z'
  },
  {
    recommendationId: '2',
    title: 'Settings',
    description: 'Cozy workspace cafe perfect for digital nomads and coffee lovers',
    venue_name: 'Settings Cafe',
    location: 'Midtown',
    social_media_url: 'https://instagram.com/settingscafe',
    trend_score: 87,
    vibe_tags: ['Cozy', 'Coffee', 'Work-friendly'],
    image_url: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=400&h=300&fit=crop',
    latitude: 40.7505,
    longitude: -73.9934,
    timestamp: '2024-01-15T14:30:00Z'
  },
  {
    recommendationId: '3',
    title: 'Emilias',
    description: 'Authentic Italian restaurant with live music and romantic atmosphere',
    venue_name: 'Emilias Ristorante',
    location: 'Little Italy',
    social_media_url: 'https://tiktok.com/@emiliasnyc',
    trend_score: 94,
    vibe_tags: ['Italian', 'Romantic', 'Live Music'],
    image_url: 'https://images.unsplash.com/photo-1544148103-0773bf10d330?w=400&h=300&fit=crop',
    latitude: 40.7193,
    longitude: -73.9969,
    timestamp: '2024-01-15T19:15:00Z'
  },
  {
    recommendationId: '4',
    title: 'Social Local Media',
    description: 'Hip social media cafe where influencers gather for content creation',
    venue_name: 'SLM Studio',
    location: 'SoHo',
    social_media_url: 'https://instagram.com/slmstudio',
    trend_score: 89,
    vibe_tags: ['Hip', 'Content Creation', 'Trendy'],
    image_url: 'https://images.unsplash.com/photo-1521017432531-fbd92d768814?w=400&h=300&fit=crop',
    latitude: 40.7235,
    longitude: -74.0027,
    timestamp: '2024-01-15T16:45:00Z'
  },
  {
    recommendationId: '5',
    title: 'The Underground',
    description: 'Secret speakeasy with craft cocktails and live jazz performances',
    venue_name: 'The Underground',
    location: 'East Village',
    social_media_url: 'https://tiktok.com/@theundergroundnyc',
    trend_score: 96,
    vibe_tags: ['Speakeasy', 'Jazz', 'Exclusive'],
    image_url: 'https://images.unsplash.com/photo-1572116469696-31de0f17cc34?w=400&h=300&fit=crop',
    latitude: 40.7282,
    longitude: -73.9942,
    timestamp: '2024-01-15T21:30:00Z'
  },
  {
    recommendationId: '6',
    title: 'Rooftop Garden',
    description: 'Beautiful rooftop garden restaurant with organic farm-to-table dining',
    venue_name: 'Sky Garden',
    location: 'Chelsea',
    social_media_url: 'https://instagram.com/skygardennyc',
    trend_score: 91,
    vibe_tags: ['Rooftop', 'Organic', 'Garden'],
    image_url: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400&h=300&fit=crop',
    latitude: 40.7451,
    longitude: -73.9956,
    timestamp: '2024-01-15T18:00:00Z'
  }
];

export const vibeFilters = [
  'Trendy', 'Cozy', 'Hip', 'Romantic', 'Exclusive', 
  'Nightlife', 'Coffee', 'Italian', 'Jazz', 'Rooftop'
];
