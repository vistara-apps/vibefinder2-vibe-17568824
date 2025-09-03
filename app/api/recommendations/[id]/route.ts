import { NextRequest, NextResponse } from 'next/server';
import { supabase } from '@/app/lib/api/supabase';

/**
 * GET /api/recommendations/[id]
 * Get a specific recommendation by ID
 */
export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const id = params.id;
    
    if (!id) {
      return NextResponse.json(
        { error: 'Recommendation ID is required' },
        { status: 400 }
      );
    }
    
    // Get recommendation from database
    const { data, error } = await supabase
      .from('recommendations')
      .select('*')
      .eq('recommendationId', id)
      .single();
    
    if (error) {
      if (error.code === 'PGRST116') { // Not found
        return NextResponse.json(
          { error: 'Recommendation not found' },
          { status: 404 }
        );
      }
      
      throw error;
    }
    
    // If not found in database, try to get from mock data
    if (!data) {
      // Import mock data dynamically to avoid circular dependencies
      const { mockRecommendations } = await import('@/app/data/mockData');
      const mockRecommendation = mockRecommendations.find(
        rec => rec.recommendationId === id
      );
      
      if (!mockRecommendation) {
        return NextResponse.json(
          { error: 'Recommendation not found' },
          { status: 404 }
        );
      }
      
      return NextResponse.json({ recommendation: mockRecommendation });
    }
    
    return NextResponse.json({ recommendation: data });
  } catch (error: any) {
    console.error('Error getting recommendation:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to get recommendation' },
      { status: 500 }
    );
  }
}

/**
 * PUT /api/recommendations/[id]/save
 * Save a recommendation for the current user
 */
export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const id = params.id;
    
    if (!id) {
      return NextResponse.json(
        { error: 'Recommendation ID is required' },
        { status: 400 }
      );
    }
    
    // Get user session
    const { data: { session } } = await supabase.auth.getSession();
    const userId = session?.user?.id;
    
    if (!userId) {
      return NextResponse.json(
        { error: 'Authentication required' },
        { status: 401 }
      );
    }
    
    // Save recommendation
    const { data, error } = await supabase
      .from('saved_recommendations')
      .insert([{ userId, recommendationId: id }])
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
 * DELETE /api/recommendations/[id]/save
 * Remove a saved recommendation for the current user
 */
export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const id = params.id;
    
    if (!id) {
      return NextResponse.json(
        { error: 'Recommendation ID is required' },
        { status: 400 }
      );
    }
    
    // Get user session
    const { data: { session } } = await supabase.auth.getSession();
    const userId = session?.user?.id;
    
    if (!userId) {
      return NextResponse.json(
        { error: 'Authentication required' },
        { status: 401 }
      );
    }
    
    // Remove saved recommendation
    const { error } = await supabase
      .from('saved_recommendations')
      .delete()
      .eq('userId', userId)
      .eq('recommendationId', id);
    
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

