// Google Maps API integration
// This is a mock implementation for development purposes

// Geocode address to coordinates
async function geocodeAddress(address: string) {
  try {
    // In a real implementation, this would call the Google Maps API
    // For now, we'll return mock data based on the address
    
    // Mock coordinates for common locations
    const mockCoordinates: Record<string, { lat: number; lng: number }> = {
      'new york': { lat: 40.7128, lng: -74.0060 },
      'los angeles': { lat: 34.0522, lng: -118.2437 },
      'chicago': { lat: 41.8781, lng: -87.6298 },
      'san francisco': { lat: 37.7749, lng: -122.4194 },
      'miami': { lat: 25.7617, lng: -80.1918 },
      'downtown': { lat: 40.7128, lng: -74.0060 },
      'west village': { lat: 40.7359, lng: -74.0041 },
      'greenwich village': { lat: 40.7308, lng: -74.0027 },
      'little italy': { lat: 40.7197, lng: -73.9957 },
      'soho': { lat: 40.7248, lng: -74.0018 },
      'chelsea': { lat: 40.7465, lng: -74.0014 },
      'east village': { lat: 40.7265, lng: -73.9815 },
      'midtown': { lat: 40.7484, lng: -73.9857 },
    };
    
    // Find matching location (case insensitive)
    const addressLower = address.toLowerCase();
    for (const [key, coords] of Object.entries(mockCoordinates)) {
      if (addressLower.includes(key)) {
        return {
          results: [
            {
              formatted_address: address,
              geometry: {
                location: coords,
              },
            },
          ],
          status: 'OK',
        };
      }
    }
    
    // Default to New York coordinates if no match found
    return {
      results: [
        {
          formatted_address: address,
          geometry: {
            location: { lat: 40.7128, lng: -74.0060 },
          },
        },
      ],
      status: 'OK',
    };
  } catch (error) {
    console.error('Error geocoding address:', error);
    throw error;
  }
}

// Reverse geocode coordinates to address
async function reverseGeocode(lat: number, lng: number) {
  try {
    // In a real implementation, this would call the Google Maps API
    // For now, we'll return mock data based on the coordinates
    
    // Mock addresses for common coordinates
    const mockAddresses: Record<string, string> = {
      '40.7128,-74.0060': 'New York, NY, USA',
      '34.0522,-118.2437': 'Los Angeles, CA, USA',
      '41.8781,-87.6298': 'Chicago, IL, USA',
      '37.7749,-122.4194': 'San Francisco, CA, USA',
      '25.7617,-80.1918': 'Miami, FL, USA',
      '40.7359,-74.0041': 'West Village, New York, NY, USA',
      '40.7308,-74.0027': 'Greenwich Village, New York, NY, USA',
      '40.7197,-73.9957': 'Little Italy, New York, NY, USA',
      '40.7248,-74.0018': 'SoHo, New York, NY, USA',
      '40.7465,-74.0014': 'Chelsea, New York, NY, USA',
      '40.7265,-73.9815': 'East Village, New York, NY, USA',
      '40.7484,-73.9857': 'Midtown, New York, NY, USA',
    };
    
    // Round coordinates to 4 decimal places for matching
    const key = `${lat.toFixed(4)},${lng.toFixed(4)}`;
    
    // Find exact match or closest match
    let closestMatch = 'New York, NY, USA';
    let closestDistance = Number.MAX_VALUE;
    
    for (const [coords, address] of Object.entries(mockAddresses)) {
      const [mockLat, mockLng] = coords.split(',').map(Number);
      const distance = Math.sqrt(
        Math.pow(lat - mockLat, 2) + Math.pow(lng - mockLng, 2)
      );
      
      if (distance < closestDistance) {
        closestDistance = distance;
        closestMatch = address;
      }
    }
    
    return {
      results: [
        {
          formatted_address: closestMatch,
          geometry: {
            location: { lat, lng },
          },
        },
      ],
      status: 'OK',
    };
  } catch (error) {
    console.error('Error reverse geocoding:', error);
    throw error;
  }
}

// Get place details
async function getPlaceDetails(placeId: string) {
  try {
    // In a real implementation, this would call the Google Maps API
    // For now, we'll return mock data
    return {
      result: {
        name: 'Mock Place',
        formatted_address: '123 Mock St, New York, NY 10001, USA',
        geometry: {
          location: { lat: 40.7128, lng: -74.0060 },
        },
        types: ['restaurant', 'bar', 'point_of_interest', 'establishment'],
        rating: 4.5,
        user_ratings_total: 1234,
        opening_hours: {
          open_now: true,
          weekday_text: [
            'Monday: 11:00 AM – 10:00 PM',
            'Tuesday: 11:00 AM – 10:00 PM',
            'Wednesday: 11:00 AM – 10:00 PM',
            'Thursday: 11:00 AM – 11:00 PM',
            'Friday: 11:00 AM – 12:00 AM',
            'Saturday: 10:00 AM – 12:00 AM',
            'Sunday: 10:00 AM – 10:00 PM',
          ],
        },
        website: 'https://example.com',
        formatted_phone_number: '(123) 456-7890',
        photos: [
          {
            photo_reference: 'mock_photo_reference',
            height: 1000,
            width: 1500,
          },
        ],
      },
      status: 'OK',
    };
  } catch (error) {
    console.error('Error getting place details:', error);
    throw error;
  }
}

// Calculate distance between two points
function calculateDistance(
  lat1: number,
  lng1: number,
  lat2: number,
  lng2: number
) {
  // Haversine formula to calculate distance between two points on Earth
  const R = 6371; // Radius of the Earth in km
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLng = (lng2 - lng1) * Math.PI / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
    Math.sin(dLng / 2) * Math.sin(dLng / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  const distance = R * c; // Distance in km
  
  return distance;
}

export default {
  geocodeAddress,
  reverseGeocode,
  getPlaceDetails,
  calculateDistance,
};

