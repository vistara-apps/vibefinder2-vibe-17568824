import { NextRequest, NextResponse } from 'next/server';
import { supabase } from '@/app/lib/api/supabase';
import { getTrendingRecommendations, getPersonalizedRecommendations } from '@/app/lib/api';

/**
 * GET /api/recommendations
 * Get recommendations based on location and filters
 */
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const location = searchParams.get('location') || 'New York';
    const limit = parseInt(searchParams.get('limit') || '10', 10);
    const vibeTags = searchParams.get('vibe_tags')?.split(',') || [];
    const minTrendScore = parseInt(searchParams.get('min_trend_score') || '0', 10);
    const personalized = searchParams.get('personalized') === 'true';
    
    // Get user session if personalized recommendations are requested
    let userId = null;
    if (personalized) {
      const { data: { session } } = await supabase.auth.getSession();
      userId = session?.user?.id;
      
      if (!userId) {
        return NextResponse.json(
          { error: 'Authentication required for personalized recommendations' },
          { status: 401 }
        );
      }
    }
    
    // Get recommendations
    const recommendations = personalized && userId
      ? await getPersonalizedRecommendations(userId, location, limit, {
          vibe_tags: vibeTags.length > 0 ? vibeTags : undefined,
          min_trend_score: minTrendScore > 0 ? minTrendScore : undefined,
        })
      : await getTrendingRecommendations(location, limit, {
          vibe_tags: vibeTags.length > 0 ? vibeTags : undefined,
          min_trend_score: minTrendScore > 0 ? minTrendScore : undefined,
        });
    
    return NextResponse.json({ recommendations });
  } catch (error: any) {
    console.error('Error getting recommendations:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to get recommendations' },
      { status: 500 }
    );
  }
}

/**
 * POST /api/recommendations
 * Save a recommendation for the current user
 */
export async function POST(request: NextRequest) {
  try {
    // Get user session
    const { data: { session } } = await supabase.auth.getSession();
    const userId = session?.user?.id;
    
    if (!userId) {
      return NextResponse.json(
        { error: 'Authentication required' },
        { status: 401 }
      );
    }
    
    // Parse request body
    const body = await request.json();
    const { recommendationId } = body;
    
    if (!recommendationId) {
      return NextResponse.json(
        { error: 'Recommendation ID is required' },
        { status: 400 }
      );
    }
    
    // Save recommendation
    const { data, error } = await supabase
      .from('saved_recommendations')
      .insert([{ userId, recommendationId }])
      .select()
      .single();
    
    if (error) {
      if (error.code === '23505') { // Unique violation
        return NextResponse.json(
          { error: 'Recommendation already saved' },
          { status: 409 }
        );
      }
      
      throw error;
    }
    
    return NextResponse.json({ success: true, data });
  } catch (error: any) {
    console.error('Error saving recommendation:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to save recommendation' },
      { status: 500 }
    );
  }
}

/**
 * DELETE /api/recommendations
 * Remove a saved recommendation for the current user
 */
export async function DELETE(request: NextRequest) {
  try {
    // Get user session
    const { data: { session } } = await supabase.auth.getSession();
    const userId = session?.user?.id;
    
    if (!userId) {
      return NextResponse.json(
        { error: 'Authentication required' },
        { status: 401 }
      );
    }
    
    // Parse request body
    const body = await request.json();
    const { recommendationId } = body;
    
    if (!recommendationId) {
      return NextResponse.json(
        { error: 'Recommendation ID is required' },
        { status: 400 }
      );
    }
    
    // Remove saved recommendation
    const { error } = await supabase
      .from('saved_recommendations')
      .delete()
      .eq('userId', userId)
      .eq('recommendationId', recommendationId);
    
    if (error) {
      throw error;
    }
    
    return NextResponse.json({ success: true });
  } catch (error: any) {
    console.error('Error removing saved recommendation:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to remove saved recommendation' },
      { status: 500 }
    );
  }
}

