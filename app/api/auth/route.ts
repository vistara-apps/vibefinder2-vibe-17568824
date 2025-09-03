import { NextRequest, NextResponse } from 'next/server';
import { supabase } from '@/app/lib/api/supabase';

/**
 * GET /api/auth/user
 * Get the current user's profile
 */
export async function GET(request: NextRequest) {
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
    
    // Get user profile
    const { data, error } = await supabase
      .from('users')
      .select('*')
      .eq('userId', userId)
      .single();
    
    if (error) {
      throw error;
    }
    
    return NextResponse.json({ user: data });
  } catch (error: any) {
    console.error('Error getting user profile:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to get user profile' },
      { status: 500 }
    );
  }
}

/**
 * POST /api/auth/signup
 * Sign up a new user
 */
export async function POST(request: NextRequest) {
  try {
    // Parse request body
    const body = await request.json();
    const { email, password } = body;
    
    if (!email || !password) {
      return NextResponse.json(
        { error: 'Email and password are required' },
        { status: 400 }
      );
    }
    
    // Sign up user
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
    });
    
    if (error) {
      throw error;
    }
    
    return NextResponse.json({ user: data.user });
  } catch (error: any) {
    console.error('Error signing up:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to sign up' },
      { status: 500 }
    );
  }
}

/**
 * PUT /api/auth/user
 * Update the current user's profile
 */
export async function PUT(request: NextRequest) {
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
    const { preferences, saved_locations, onboarding_complete } = body;
    
    // Update user profile
    const { data, error } = await supabase
      .from('users')
      .update({
        preferences: preferences !== undefined ? preferences : undefined,
        saved_locations: saved_locations !== undefined ? saved_locations : undefined,
        onboarding_complete: onboarding_complete !== undefined ? onboarding_complete : undefined,
      })
      .eq('userId', userId)
      .select()
      .single();
    
    if (error) {
      throw error;
    }
    
    return NextResponse.json({ user: data });
  } catch (error: any) {
    console.error('Error updating user profile:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to update user profile' },
      { status: 500 }
    );
  }
}

