# PitchHub Setup Guide

This guide will walk you through setting up the PitchHub application from scratch.

## Prerequisites

- Node.js 18 or higher
- npm or yarn
- A Supabase account (free tier works)

## Step 1: Install Dependencies

```bash
npm install
```

This will install all required packages including:
- Next.js 14
- Supabase client libraries
- Radix UI components
- Tailwind CSS
- TypeScript

## Step 2: Set Up Supabase

### 2.1 Create a Supabase Project

1. Go to [supabase.com](https://supabase.com)
2. Sign in or create an account
3. Click "New Project"
4. Fill in your project details:
   - Name: PitchHub (or your preferred name)
   - Database Password: Create a strong password
   - Region: Choose closest to your users
5. Wait for the project to be created (takes ~2 minutes)

### 2.2 Get Your API Credentials

1. In your Supabase project dashboard, go to **Settings** > **API**
2. Copy the following values:
   - **Project URL** (under "Project URL")
   - **anon public** key (under "Project API keys")

### 2.3 Configure Environment Variables

1. Copy the example environment file:
   ```bash
   cp .env.example .env.local
   ```

2. Edit `.env.local` and add your Supabase credentials:
   ```
   NEXT_PUBLIC_SUPABASE_URL=your_project_url_here
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key_here
   ```

## Step 3: Set Up the Database

### 3.1 Run the SQL Schema

1. In your Supabase project dashboard, go to **SQL Editor**
2. Click "New Query"
3. Open the file `supabase/schema.sql` in your code editor
4. Copy all the SQL content
5. Paste it into the Supabase SQL Editor
6. Click "Run" to execute the schema

This will create:
- **profiles** table for user information
- **pitches** table for startup pitches
- **interests** table for investor interest registrations
- Row Level Security (RLS) policies
- Necessary indexes and triggers

### 3.2 Verify the Setup

1. Go to **Table Editor** in Supabase
2. You should see three tables: `profiles`, `pitches`, and `interests`
3. Check that RLS is enabled (shield icon should be green)

## Step 4: Run the Application

### 4.1 Start the Development Server

```bash
npm run dev
```

The application will start on [http://localhost:3000](http://localhost:3000)

### 4.2 Test the Application

1. **Visit the homepage**: http://localhost:3000
2. **Sign up**: Click "Get Started" and create an account
   - Choose either "Founder" or "Investor" role
3. **Verify authentication**: You should be redirected to your dashboard

## Step 5: Test Key Features

### As a Founder:

1. **Create a pitch**:
   - Click "Create New Pitch" from your dashboard
   - Fill in company details
   - Choose "Published" status to make it visible
   - Click "Create Pitch"

2. **View your pitch**:
   - Go back to dashboard
   - Click "View" on your pitch
   - Verify all information displays correctly

3. **Edit your pitch**:
   - Click "Edit" from dashboard or pitch page
   - Make changes and save

### As an Investor:

1. **Browse pitches**:
   - Click "Browse Pitches" from dashboard or homepage
   - View available pitches

2. **Register interest**:
   - Click on a pitch to view details
   - Scroll to "Register Interest" section
   - Add an optional message
   - Click "Register Interest"

3. **View your interests**:
   - Go to your dashboard
   - See all pitches you've expressed interest in

## Troubleshooting

### Issue: "Invalid API key" error

**Solution**: Double-check your `.env.local` file has the correct Supabase URL and anon key.

### Issue: Database errors

**Solution**: 
1. Verify the SQL schema was executed successfully
2. Check that RLS policies are enabled
3. Try running the schema again (it's safe to re-run)

### Issue: Authentication not working

**Solution**:
1. Check Supabase Auth settings: **Authentication** > **Providers**
2. Ensure Email provider is enabled
3. Check your email for confirmation (if email confirmation is enabled)

### Issue: Module not found errors

**Solution**:
```bash
rm -rf node_modules package-lock.json
npm install
```

## Production Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import your repository
4. Add environment variables:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
5. Deploy

### Environment Variables for Production

Make sure to set the same environment variables in your production environment:
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`

## Security Notes

1. **Never commit `.env.local`** - It's already in `.gitignore`
2. **Use environment variables** for all sensitive data
3. **RLS is enabled** - Database access is controlled by policies
4. **Anon key is safe to expose** - It's designed for client-side use

## Next Steps

- Customize the branding and colors in `tailwind.config.ts`
- Add email notifications using Supabase Edge Functions
- Implement file uploads for pitch logos
- Add analytics and tracking
- Set up custom domain

## Support

For issues or questions:
- Check the [Supabase Documentation](https://supabase.com/docs)
- Check the [Next.js Documentation](https://nextjs.org/docs)
- Review the code comments in the project

## Database Schema Reference

### profiles
- User profiles with role (founder/investor)
- Linked to Supabase Auth users

### pitches
- Startup pitch information
- Created by founders
- Can be draft, published, or closed

### interests
- Investor interest in pitches
- Links investors to pitches
- Includes optional message
- Status: pending, accepted, or declined
