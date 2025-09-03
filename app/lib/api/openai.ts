// OpenAI API integration
// This is a mock implementation for development purposes

// Analyze video content
async function analyzeVideoContent(transcript: string, summary: string) {
  try {
    // In a real implementation, this would call the OpenAI API
    // For now, we'll return mock data
    return {
      venue_name: 'Skyline Lounge',
      venue_type: 'Rooftop Bar',
      vibe_tags: ['Trendy', 'Rooftop', 'Nightlife'],
      description: 'A trendy rooftop bar with panoramic city views, craft cocktails, and a vibrant atmosphere. Perfect for sunset drinks and Instagram-worthy moments.',
      confidence: 0.92,
    };
  } catch (error) {
    console.error('Error analyzing video content:', error);
    throw error;
  }
}

// Generate recommendation description
async function generateRecommendationDescription(
  venueName: string,
  venueType: string,
  vibeTags: string[],
  transcriptSummary: string
) {
  try {
    // In a real implementation, this would call the OpenAI API
    // For now, we'll return mock data
    
    // Mock descriptions based on venue type
    const descriptions: Record<string, string> = {
      'Rooftop Bar': 'A trendy rooftop bar with panoramic city views, craft cocktails, and a vibrant atmosphere. Perfect for sunset drinks and Instagram-worthy moments.',
      'Café': 'A charming café tucked away in a lush garden setting. Known for organic coffee, homemade pastries, and a peaceful atmosphere away from the city bustle.',
      'Jazz Club': 'An intimate jazz club with live performances, classic cocktails, and vintage vinyl decor. The perfect spot for music lovers seeking authentic jazz vibes.',
      'Italian Restaurant': 'A family-owned Italian restaurant specializing in handmade pasta and traditional recipes. The intimate setting and warm service create a romantic dining experience.',
      'Co-working Space': 'A modern co-working café with high-speed internet, plenty of outlets, and excellent coffee. The minimalist design and quiet atmosphere make it ideal for focused work.',
      'Photo Studio': 'A trendy photo and video studio with Instagram-worthy backdrops, professional lighting, and a social atmosphere. Popular among influencers and content creators.',
      'Cocktail Bar': 'A hidden speakeasy behind an unassuming storefront. Known for innovative cocktails, intimate atmosphere, and exclusive vibe. Reservations highly recommended.',
      'Yoga Studio': 'A rooftop yoga studio offering classes with breathtaking city views. The sunset sessions are particularly popular for their serene atmosphere and Instagram potential.',
    };
    
    return descriptions[venueType] || 
      `A popular ${venueType.toLowerCase()} known for its ${vibeTags.join(', ').toLowerCase()} atmosphere. ${transcriptSummary}`;
  } catch (error) {
    console.error('Error generating recommendation description:', error);
    throw error;
  }
}

// Extract location from text
async function extractLocationFromText(text: string) {
  try {
    // In a real implementation, this would call the OpenAI API
    // For now, we'll use a simple regex to extract location
    const locationRegex = /(in|at)\s+([A-Z][a-z]+(?:\s+[A-Z][a-z]+)*)/g;
    const matches = text.match(locationRegex);
    
    if (matches && matches.length > 0) {
      // Extract location from match (remove 'in' or 'at')
      const location = matches[0].replace(/^(in|at)\s+/, '');
      return { location, confidence: 0.85 };
    }
    
    return { location: 'New York', confidence: 0.5 }; // Default location
  } catch (error) {
    console.error('Error extracting location from text:', error);
    throw error;
  }
}

// Generate vibe tags
async function generateVibeTags(text: string) {
  try {
    // In a real implementation, this would call the OpenAI API
    // For now, we'll use keyword matching
    const vibeKeywords: Record<string, string[]> = {
      'Trendy': ['trendy', 'popular', 'hip', 'cool', 'hot spot', 'buzzing'],
      'Cozy': ['cozy', 'comfortable', 'warm', 'intimate', 'snug', 'homey'],
      'Hip': ['hip', 'stylish', 'fashionable', 'chic', 'modern'],
      'Romantic': ['romantic', 'intimate', 'date', 'couples', 'candlelit'],
      'Exclusive': ['exclusive', 'VIP', 'upscale', 'luxury', 'high-end'],
      'Nightlife': ['nightlife', 'party', 'club', 'dancing', 'drinks', 'bar'],
      'Coffee': ['coffee', 'café', 'espresso', 'latte', 'cappuccino'],
      'Italian': ['Italian', 'pasta', 'pizza', 'risotto', 'trattoria'],
      'Jazz': ['jazz', 'music', 'live music', 'band', 'performance'],
      'Rooftop': ['rooftop', 'terrace', 'outdoor', 'view', 'skyline'],
      'Garden': ['garden', 'outdoor', 'plants', 'greenery', 'patio'],
      'Organic': ['organic', 'sustainable', 'farm-to-table', 'local'],
      'Speakeasy': ['speakeasy', 'hidden', 'secret', 'password', 'cocktails'],
      'Live Music': ['live music', 'band', 'performance', 'concert', 'show'],
      'Work-friendly': ['work', 'laptop', 'wifi', 'productive', 'quiet'],
      'Content Creation': ['content', 'Instagram', 'photo', 'video', 'influencer'],
    };
    
    const textLower = text.toLowerCase();
    const matchedVibes: Record<string, number> = {};
    
    // Count keyword matches for each vibe
    Object.entries(vibeKeywords).forEach(([vibe, keywords]) => {
      keywords.forEach(keyword => {
        if (textLower.includes(keyword.toLowerCase())) {
          matchedVibes[vibe] = (matchedVibes[vibe] || 0) + 1;
        }
      });
    });
    
    // Sort vibes by match count and take top 3
    const vibeTags = Object.entries(matchedVibes)
      .sort(([_, countA], [__, countB]) => countB - countA)
      .slice(0, 3)
      .map(([vibe]) => vibe);
    
    return vibeTags.length > 0 ? vibeTags : ['Trendy', 'Nightlife']; // Default tags
  } catch (error) {
    console.error('Error generating vibe tags:', error);
    throw error;
  }
}

export default {
  analyzeVideoContent,
  generateRecommendationDescription,
  extractLocationFromText,
  generateVibeTags,
};

