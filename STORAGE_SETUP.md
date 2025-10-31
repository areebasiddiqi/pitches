# Supabase Storage Setup Guide

This guide explains how to set up Supabase Storage for document uploads in PitchHub.

## What's New

The application now supports uploading:
- **Company Logos** (images)
- **Pitch Videos** (MP4, MOV)
- **Pitch Decks** (PDF)
- **One Pagers** (PDF)
- **Business Plans** (PDF)

Additional pitch fields:
- Team Size
- Founded Year
- Annual Revenue

## Storage Setup

### Option 1: Automatic Setup (Recommended)

When you run the updated `supabase/schema.sql`, the storage bucket and policies are created automatically.

1. Go to your Supabase project dashboard
2. Navigate to **SQL Editor**
3. Copy the entire contents of `supabase/schema.sql`
4. Paste and run the SQL

This will:
- Create the `pitch-documents` storage bucket
- Set up public read access
- Configure upload/update/delete policies

### Option 2: Manual Setup

If the automatic setup doesn't work, follow these steps:

#### Step 1: Create Storage Bucket

1. In Supabase dashboard, go to **Storage**
2. Click **New bucket**
3. Enter bucket name: `pitch-documents`
4. Set **Public bucket**: ON
5. Click **Create bucket**

#### Step 2: Set Up Policies

Go to **Storage** > **Policies** and create these policies for the `pitch-documents` bucket:

**Policy 1: Public Access (SELECT)**
```sql
CREATE POLICY "Public Access"
ON storage.objects FOR SELECT
USING (bucket_id = 'pitch-documents');
```

**Policy 2: Authenticated Upload (INSERT)**
```sql
CREATE POLICY "Authenticated users can upload"
ON storage.objects FOR INSERT
WITH CHECK (
  bucket_id = 'pitch-documents' AND
  auth.role() = 'authenticated'
);
```

**Policy 3: User Update (UPDATE)**
```sql
CREATE POLICY "Users can update their own files"
ON storage.objects FOR UPDATE
USING (
  bucket_id = 'pitch-documents' AND
  auth.uid()::text = (storage.foldername(name))[1]
);
```

**Policy 4: User Delete (DELETE)**
```sql
CREATE POLICY "Users can delete their own files"
ON storage.objects FOR DELETE
USING (
  bucket_id = 'pitch-documents' AND
  auth.uid()::text = (storage.foldername(name))[1]
);
```

## Update Existing Database

If you already have a database with the old schema, run this migration:

```sql
-- Add new columns to pitches table
ALTER TABLE pitches 
ADD COLUMN IF NOT EXISTS video_url TEXT,
ADD COLUMN IF NOT EXISTS pitch_deck_url TEXT,
ADD COLUMN IF NOT EXISTS one_pager_url TEXT,
ADD COLUMN IF NOT EXISTS business_plan_url TEXT,
ADD COLUMN IF NOT EXISTS team_size INTEGER,
ADD COLUMN IF NOT EXISTS founded_year INTEGER,
ADD COLUMN IF NOT EXISTS revenue NUMERIC;
```

## File Upload Limits

- **Images (Logo)**: Max 5MB, formats: PNG, JPG, JPEG, GIF
- **Videos**: Max 50MB, formats: MP4, MOV, AVI
- **Documents**: Max 50MB, format: PDF

## Storage Structure

Files are organized by user ID:
```
pitch-documents/
├── {user-id-1}/
│   ├── logo_1234567890.png
│   ├── video_1234567891.mp4
│   ├── pitch_deck_1234567892.pdf
│   ├── one_pager_1234567893.pdf
│   └── business_plan_1234567894.pdf
├── {user-id-2}/
│   └── ...
```

## Security

- Files are stored in user-specific folders
- Users can only modify/delete their own files
- All uploaded files are publicly readable (for investors to view)
- Authentication required for uploads

## Troubleshooting

### Issue: "Failed to upload file"

**Solutions:**
1. Check file size (must be under 50MB)
2. Verify storage bucket exists and is public
3. Check storage policies are correctly set
4. Ensure user is authenticated

### Issue: "Storage bucket not found"

**Solution:**
Run the storage bucket creation SQL from the schema file or create it manually in the dashboard.

### Issue: "Permission denied"

**Solution:**
Verify the storage policies are set up correctly. The authenticated user must have INSERT permissions.

### Issue: Files not displaying

**Solution:**
1. Check the bucket is set to **Public**
2. Verify the file URL is correct
3. Check browser console for errors

## Testing File Uploads

1. Sign in as a founder
2. Go to "Create New Pitch"
3. Scroll to "Media & Documents" section
4. Click on any file input
5. Select a file
6. Wait for upload confirmation
7. File should show as "uploaded" with a view link

## Storage Costs

Supabase Free Tier includes:
- 1GB storage
- 2GB bandwidth per month

For production:
- Pro plan: $25/month (100GB storage, 200GB bandwidth)
- Pay-as-you-go for additional usage

## Best Practices

1. **Compress images** before uploading to save space
2. **Keep videos short** (2-3 minutes recommended)
3. **Optimize PDFs** to reduce file size
4. **Delete old files** when updating to free up space
5. **Use appropriate file formats** as specified

## API Usage

The FileUpload component handles all storage operations:

```typescript
// Upload
const { data, error } = await supabase.storage
  .from('pitch-documents')
  .upload(fileName, file);

// Get public URL
const { data: { publicUrl } } = supabase.storage
  .from('pitch-documents')
  .getPublicUrl(fileName);

// Delete
await supabase.storage
  .from('pitch-documents')
  .remove([filePath]);
```

## Support

For Supabase Storage documentation:
https://supabase.com/docs/guides/storage
