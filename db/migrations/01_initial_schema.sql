-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Create users table
CREATE TABLE IF NOT EXISTS users (
  "userId" UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  "preferences" TEXT[] DEFAULT '{}',
  "saved_locations" TEXT[] DEFAULT '{}',
  "onboarding_complete" BOOLEAN DEFAULT FALSE,
  "created_at" TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  "updated_at" TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create venues table
CREATE TABLE IF NOT EXISTS venues (
  "venueId" UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  "name" TEXT NOT NULL,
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
  "venue_name" TEXT NOT NULL,
  "location" TEXT NOT NULL,
  "social_media_url" TEXT NOT NULL,
  "trend_score" INTEGER NOT NULL,
  "vibe_tags" TEXT[] DEFAULT '{}',
  "image_url" TEXT NOT NULL,
  "video_url" TEXT,
  "timestamp" TIMESTAMP WITH TIME ZONE NOT NULL,
  "latitude" DOUBLE PRECISION NOT NULL,
  "longitude" DOUBLE PRECISION NOT NULL,
  "created_at" TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  "updated_at" TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  FOREIGN KEY ("venue_name") REFERENCES venues("name") ON DELETE CASCADE
);

-- Create saved_recommendations table
CREATE TABLE IF NOT EXISTS saved_recommendations (
  "id" UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  "userId" UUID NOT NULL,
  "recommendationId" UUID NOT NULL,
  "created_at" TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  FOREIGN KEY ("userId") REFERENCES users("userId") ON DELETE CASCADE,
  FOREIGN KEY ("recommendationId") REFERENCES recommendations("recommendationId") ON DELETE CASCADE,
  UNIQUE ("userId", "recommendationId")
);

-- Create user_interactions table
CREATE TABLE IF NOT EXISTS user_interactions (
  "id" UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  "userId" UUID NOT NULL,
  "recommendationId" UUID NOT NULL,
  "interaction_type" TEXT NOT NULL,
  "created_at" TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  FOREIGN KEY ("userId") REFERENCES users("userId") ON DELETE CASCADE,
  FOREIGN KEY ("recommendationId") REFERENCES recommendations("recommendationId") ON DELETE CASCADE
);

-- Create indexes for performance
CREATE INDEX IF NOT EXISTS idx_recommendations_location ON recommendations("location");
CREATE INDEX IF NOT EXISTS idx_recommendations_trend_score ON recommendations("trend_score");
CREATE INDEX IF NOT EXISTS idx_recommendations_timestamp ON recommendations("timestamp");
CREATE INDEX IF NOT EXISTS idx_saved_recommendations_userId ON saved_recommendations("userId");
CREATE INDEX IF NOT EXISTS idx_user_interactions_userId ON user_interactions("userId");
CREATE INDEX IF NOT EXISTS idx_user_interactions_recommendationId ON user_interactions("recommendationId");
CREATE INDEX IF NOT EXISTS idx_user_interactions_type ON user_interactions("interaction_type");

-- Create updated_at trigger function
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW."updated_at" = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create triggers for updated_at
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

-- Create user profile on signup trigger
CREATE OR REPLACE FUNCTION create_user_profile_on_signup()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO users ("userId")
  VALUES (NEW.id)
  ON CONFLICT DO NOTHING;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create trigger for user profile creation
CREATE TRIGGER on_auth_user_created
AFTER INSERT ON auth.users
FOR EACH ROW
EXECUTE FUNCTION create_user_profile_on_signup();

-- Set up Row Level Security (RLS)
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE saved_recommendations ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_interactions ENABLE ROW LEVEL SECURITY;

-- Create RLS policies
CREATE POLICY "Users can view their own data" ON users
  FOR SELECT USING (auth.uid() = "userId");

CREATE POLICY "Users can update their own data" ON users
  FOR UPDATE USING (auth.uid() = "userId");

CREATE POLICY "Users can view their own saved recommendations" ON saved_recommendations
  FOR SELECT USING (auth.uid() = "userId");

CREATE POLICY "Users can insert their own saved recommendations" ON saved_recommendations
  FOR INSERT WITH CHECK (auth.uid() = "userId");

CREATE POLICY "Users can delete their own saved recommendations" ON saved_recommendations
  FOR DELETE USING (auth.uid() = "userId");

CREATE POLICY "Users can view their own interactions" ON user_interactions
  FOR SELECT USING (auth.uid() = "userId");

CREATE POLICY "Users can insert their own interactions" ON user_interactions
  FOR INSERT WITH CHECK (auth.uid() = "userId");

-- Public access policies
CREATE POLICY "Public can view recommendations" ON recommendations
  FOR SELECT USING (true);

CREATE POLICY "Public can view venues" ON venues
  FOR SELECT USING (true);

