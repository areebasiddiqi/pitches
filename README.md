# Pitch Platform

A modern pitch platform connecting founders with investors. Founders can create pitch pages for their startups, and investors can register interest in pitches they find compelling.

## Features

- **Two User Roles**: Founder and Investor profiles
- **Pitch Creation**: Founders can create detailed pitch pages with:
  - Company information (name, tagline, description)
  - Metrics (team size, founded year, revenue)
  - Funding details (goal, stage, industry)
  - Media uploads (logo, pitch video)
  - Document uploads (pitch deck, one pager, business plan)
- **File Storage**: Secure document storage using Supabase Storage
- **Interest Registration**: Investors can express interest in pitches
- **Authentication**: Secure authentication powered by Supabase
- **Modern UI**: Beautiful, responsive interface built with Next.js and Tailwind CSS

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Database & Auth**: Supabase
- **Styling**: Tailwind CSS
- **UI Components**: Radix UI
- **Icons**: Lucide React
- **Language**: TypeScript

## Getting Started

### Prerequisites

- Node.js 18+ installed
- A Supabase account and project

### Setup

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Set up Supabase**:
   - Create a new project at [supabase.com](https://supabase.com)
   - Go to Project Settings > API
   - Copy your project URL and anon key

3. **Configure environment variables**:
   ```bash
   cp .env.example .env.local
   ```
   
   Edit `.env.local` and add your Supabase credentials:
   ```
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

4. **Set up the database and storage**:
   - Go to your Supabase project dashboard
   - Navigate to SQL Editor
   - Copy the contents of `supabase/schema.sql`
   - Paste and run the SQL script
   - This will create tables, policies, and the storage bucket
   - See `STORAGE_SETUP.md` for detailed storage configuration

5. **Run the development server**:
   ```bash
   npm run dev
   ```

6. **Open your browser**:
   Navigate to [http://localhost:3000](http://localhost:3000)

## Database Schema

### Tables

- **profiles**: User profiles with role (founder/investor)
- **pitches**: Pitch pages created by founders
- **interests**: Interest registrations from investors

### Row Level Security

All tables have RLS enabled with appropriate policies:
- Users can only modify their own data
- Published pitches are publicly viewable
- Interests are only visible to the investor and pitch founder

## Usage

### For Founders

1. Sign up and select "Founder" as your role
2. Complete your profile
3. Create a new pitch with your startup details
4. Publish your pitch to make it visible to investors
5. View and manage interest from investors

### For Investors

1. Sign up and select "Investor" as your role
2. Complete your profile
3. Browse published pitches
4. Register interest in pitches you like
5. Track your interests in your dashboard

## Project Structure

```
pitch/
├── app/                    # Next.js app directory
│   ├── (auth)/            # Authentication pages
│   ├── dashboard/         # User dashboards
│   ├── pitches/           # Pitch pages
│   └── layout.tsx         # Root layout
├── components/            # React components
│   ├── ui/               # UI components
│   └── ...               # Feature components
├── lib/                   # Utility functions
│   ├── supabase/         # Supabase client & types
│   └── utils.ts          # Helper functions
└── supabase/             # Database schema
```

## License

MIT
