-- Create tables for VibeFinder application

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Create users table
CREATE TABLE IF NOT EXISTS users (
  "userId" UUID PRIMARY KEY REFERENCES auth.users(id),
  "preferences" TEXT[] DEFAULT '{}',
  "saved_locations" TEXT[] DEFAULT '{}',
  "onboarding_complete" BOOLEAN DEFAULT FALSE,
  "created_at" TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  "updated_at" TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create venues table
CREATE TABLE IF NOT EXISTS venues (
  "venueId" UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  "name" TEXT UNIQUE NOT NULL,
  "address" TEXT NOT NULL,
  "latitude" DOUBLE PRECISION NOT NULL,
  "longitude" DOUBLE PRECISION NOT NULL,
  "categories" TEXT[] DEFAULT '{}',
  "created_at" TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  "updated_at" TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create recommendations table
CREATE TABLE IF NOT EXISTS recommendations (
  "recommendationId" UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  "title" TEXT NOT NULL,
  "description" TEXT NOT NULL,
  "venue_name" TEXT NOT NULL REFERENCES venues("name"),
  "location" TEXT NOT NULL,
  "social_media_url" TEXT NOT NULL,
  "trend_score" INTEGER NOT NULL,
  "vibe_tags" TEXT[] DEFAULT '{}',
  "image_url" TEXT NOT NULL,
  "video_url" TEXT,
  "timestamp" TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  "latitude" DOUBLE PRECISION NOT NULL,
  "longitude" DOUBLE PRECISION NOT NULL,
  "created_at" TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  "updated_at" TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create saved_recommendations table
CREATE TABLE IF NOT EXISTS saved_recommendations (
  "id" UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  "userId" UUID NOT NULL REFERENCES users("userId") ON DELETE CASCADE,
  "recommendationId" UUID NOT NULL REFERENCES recommendations("recommendationId") ON DELETE CASCADE,
  "created_at" TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE("userId", "recommendationId")
);

-- Create user_interactions table
CREATE TABLE IF NOT EXISTS user_interactions (
  "id" UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  "userId" UUID NOT NULL REFERENCES users("userId") ON DELETE CASCADE,
  "recommendationId" UUID NOT NULL REFERENCES recommendations("recommendationId") ON DELETE CASCADE,
  "interaction_type" TEXT NOT NULL, -- 'view', 'like', 'share', etc.
  "created_at" TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes for performance
CREATE INDEX IF NOT EXISTS idx_recommendations_trend_score ON recommendations("trend_score" DESC);
CREATE INDEX IF NOT EXISTS idx_recommendations_location ON recommendations("location");
CREATE INDEX IF NOT EXISTS idx_recommendations_vibe_tags ON recommendations USING GIN ("vibe_tags");
CREATE INDEX IF NOT EXISTS idx_venues_location ON venues("latitude", "longitude");
CREATE INDEX IF NOT EXISTS idx_venues_categories ON venues USING GIN ("categories");
CREATE INDEX IF NOT EXISTS idx_user_interactions_user ON user_interactions("userId");
CREATE INDEX IF NOT EXISTS idx_user_interactions_recommendation ON user_interactions("recommendationId");
CREATE INDEX IF NOT EXISTS idx_saved_recommendations_user ON saved_recommendations("userId");

-- Create function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW."updated_at" = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create triggers to update updated_at timestamp
CREATE TRIGGER update_users_updated_at
BEFORE UPDATE ON users
FOR EACH ROW
EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_venues_updated_at
BEFORE UPDATE ON venues
FOR EACH ROW
EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_recommendations_updated_at
BEFORE UPDATE ON recommendations
FOR EACH ROW
EXECUTE FUNCTION update_updated_at_column();

-- Create function to create user profile on signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.users ("userId")
  VALUES (NEW.id);
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Create trigger to create user profile on signup
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- Enable Row Level Security (RLS)
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE venues ENABLE ROW LEVEL SECURITY;
ALTER TABLE recommendations ENABLE ROW LEVEL SECURITY;
ALTER TABLE saved_recommendations ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_interactions ENABLE ROW LEVEL SECURITY;

-- Create RLS policies
-- Users can only read/write their own data
CREATE POLICY "Users can view their own data" ON users
  FOR SELECT USING (auth.uid() = "userId");

CREATE POLICY "Users can update their own data" ON users
  FOR UPDATE USING (auth.uid() = "userId");

-- Anyone can read venues and recommendations
CREATE POLICY "Anyone can view venues" ON venues
  FOR SELECT USING (true);

CREATE POLICY "Anyone can view recommendations" ON recommendations
  FOR SELECT USING (true);

-- Users can only read/write their own saved recommendations
CREATE POLICY "Users can view their own saved recommendations" ON saved_recommendations
  FOR SELECT USING (auth.uid() = "userId");

CREATE POLICY "Users can insert their own saved recommendations" ON saved_recommendations
  FOR INSERT WITH CHECK (auth.uid() = "userId");

CREATE POLICY "Users can delete their own saved recommendations" ON saved_recommendations
  FOR DELETE USING (auth.uid() = "userId");

-- Users can only read/write their own interactions
CREATE POLICY "Users can view their own interactions" ON user_interactions
  FOR SELECT USING (auth.uid() = "userId");

CREATE POLICY "Users can insert their own interactions" ON user_interactions
  FOR INSERT WITH CHECK (auth.uid() = "userId");

