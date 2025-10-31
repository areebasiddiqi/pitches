-- Migration: Add new fields to pitches table and create storage bucket
-- Run this if you already have an existing database

-- Add new columns to pitches table
ALTER TABLE pitches 
ADD COLUMN IF NOT EXISTS video_url TEXT,
ADD COLUMN IF NOT EXISTS pitch_deck_url TEXT,
ADD COLUMN IF NOT EXISTS one_pager_url TEXT,
ADD COLUMN IF NOT EXISTS business_plan_url TEXT,
ADD COLUMN IF NOT EXISTS team_size INTEGER,
ADD COLUMN IF NOT EXISTS founded_year INTEGER,
ADD COLUMN IF NOT EXISTS revenue NUMERIC;

-- Create storage bucket for pitch documents
INSERT INTO storage.buckets (id, name, public)
VALUES ('pitch-documents', 'pitch-documents', true)
ON CONFLICT (id) DO NOTHING;

-- Storage policies for pitch documents

-- Policy 1: Public read access
CREATE POLICY "Public Access"
ON storage.objects FOR SELECT
USING (bucket_id = 'pitch-documents');

-- Policy 2: Authenticated users can upload
CREATE POLICY "Authenticated users can upload"
ON storage.objects FOR INSERT
WITH CHECK (
  bucket_id = 'pitch-documents' AND
  auth.role() = 'authenticated'
);

-- Policy 3: Users can update their own files
CREATE POLICY "Users can update their own files"
ON storage.objects FOR UPDATE
USING (
  bucket_id = 'pitch-documents' AND
  auth.uid()::text = (storage.foldername(name))[1]
);

-- Policy 4: Users can delete their own files
CREATE POLICY "Users can delete their own files"
ON storage.objects FOR DELETE
USING (
  bucket_id = 'pitch-documents' AND
  auth.uid()::text = (storage.foldername(name))[1]
);
