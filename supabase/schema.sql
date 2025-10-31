-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Create profiles table
CREATE TABLE IF NOT EXISTS profiles (
  id UUID REFERENCES auth.users(id) PRIMARY KEY,
  email TEXT NOT NULL UNIQUE,
  full_name TEXT,
  role TEXT NOT NULL CHECK (role IN ('founder', 'investor')),
  avatar_url TEXT,
  company TEXT,
  location TEXT,
  bio TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create pitches table
CREATE TABLE IF NOT EXISTS pitches (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  founder_id UUID REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  company_name TEXT NOT NULL,
  tagline TEXT,
  description TEXT NOT NULL,
  industry TEXT,
  stage TEXT,
  funding_goal NUMERIC,
  location TEXT,
  website TEXT,
  logo_url TEXT,
  status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'published', 'closed')),
  -- Additional fields for media and documents
  video_url TEXT,
  pitch_deck_url TEXT,
  one_pager_url TEXT,
  business_plan_url TEXT,
  -- Additional company metrics
  team_size INTEGER,
  founded_year INTEGER,
  revenue NUMERIC,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create interests table
CREATE TABLE IF NOT EXISTS interests (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  pitch_id UUID REFERENCES pitches(id) ON DELETE CASCADE NOT NULL,
  investor_id UUID REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  message TEXT,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'accepted', 'declined')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(pitch_id, investor_id)
);

-- Create indexes
CREATE INDEX IF NOT EXISTS idx_pitches_founder_id ON pitches(founder_id);
CREATE INDEX IF NOT EXISTS idx_pitches_status ON pitches(status);
CREATE INDEX IF NOT EXISTS idx_interests_pitch_id ON interests(pitch_id);
CREATE INDEX IF NOT EXISTS idx_interests_investor_id ON interests(investor_id);

-- Enable Row Level Security
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE pitches ENABLE ROW LEVEL SECURITY;
ALTER TABLE interests ENABLE ROW LEVEL SECURITY;

-- Profiles policies
CREATE POLICY "Public profiles are viewable by everyone"
  ON profiles FOR SELECT
  USING (true);

CREATE POLICY "Users can insert their own profile"
  ON profiles FOR INSERT
  WITH CHECK (auth.uid() = id);

CREATE POLICY "Users can update their own profile"
  ON profiles FOR UPDATE
  USING (auth.uid() = id);

-- Pitches policies
CREATE POLICY "Published pitches are viewable by everyone"
  ON pitches FOR SELECT
  USING (status = 'published' OR founder_id = auth.uid());

CREATE POLICY "Founders can insert their own pitches"
  ON pitches FOR INSERT
  WITH CHECK (
    auth.uid() = founder_id AND
    EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'founder')
  );

CREATE POLICY "Founders can update their own pitches"
  ON pitches FOR UPDATE
  USING (auth.uid() = founder_id);

CREATE POLICY "Founders can delete their own pitches"
  ON pitches FOR DELETE
  USING (auth.uid() = founder_id);

-- Interests policies
CREATE POLICY "Interests are viewable by pitch founder and investor"
  ON interests FOR SELECT
  USING (
    investor_id = auth.uid() OR
    EXISTS (SELECT 1 FROM pitches WHERE pitches.id = interests.pitch_id AND pitches.founder_id = auth.uid())
  );

CREATE POLICY "Investors can register interest"
  ON interests FOR INSERT
  WITH CHECK (
    auth.uid() = investor_id AND
    EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'investor')
  );

CREATE POLICY "Investors can update their own interests"
  ON interests FOR UPDATE
  USING (auth.uid() = investor_id);

CREATE POLICY "Investors can delete their own interests"
  ON interests FOR DELETE
  USING (auth.uid() = investor_id);

-- Function to handle updated_at
CREATE OR REPLACE FUNCTION handle_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Triggers for updated_at
CREATE TRIGGER set_profiles_updated_at
  BEFORE UPDATE ON profiles
  FOR EACH ROW
  EXECUTE FUNCTION handle_updated_at();

CREATE TRIGGER set_pitches_updated_at
  BEFORE UPDATE ON pitches
  FOR EACH ROW
  EXECUTE FUNCTION handle_updated_at();

CREATE TRIGGER set_interests_updated_at
  BEFORE UPDATE ON interests
  FOR EACH ROW
  EXECUTE FUNCTION handle_updated_at();

-- Function to automatically create profile on signup
CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, email, role)
  VALUES (NEW.id, NEW.email, 'founder');
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger for new user
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW
  EXECUTE FUNCTION handle_new_user();

-- Create storage bucket for pitch documents
INSERT INTO storage.buckets (id, name, public)
VALUES ('pitch-documents', 'pitch-documents', true)
ON CONFLICT (id) DO NOTHING;

-- Storage policies for pitch documents
CREATE POLICY "Public Access"
ON storage.objects FOR SELECT
USING (bucket_id = 'pitch-documents');

CREATE POLICY "Authenticated users can upload"
ON storage.objects FOR INSERT
WITH CHECK (
  bucket_id = 'pitch-documents' AND
  auth.role() = 'authenticated'
);

CREATE POLICY "Users can update their own files"
ON storage.objects FOR UPDATE
USING (
  bucket_id = 'pitch-documents' AND
  auth.uid()::text = (storage.foldername(name))[1]
);

CREATE POLICY "Users can delete their own files"
ON storage.objects FOR DELETE
USING (
  bucket_id = 'pitch-documents' AND
  auth.uid()::text = (storage.foldername(name))[1]
);
