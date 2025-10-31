# PitchHub - Project Summary

A modern pitch platform connecting founders with investors, inspired by the SeedLegals design you provided.

## Features Implemented

### ✅ Two User Profiles
- **Founder Profile**: Create and manage startup pitches
- **Investor Profile**: Browse pitches and register interest

### ✅ Authentication System
- Email/password authentication via Supabase
- Role selection during signup (Founder or Investor)
- Secure session management with middleware
- Protected routes based on user role

### ✅ Founder Features
- Create detailed pitch pages with:
  - Company name, tagline, description
  - Industry, stage, funding goal
  - Location and website
  - Draft/Published/Closed status
- Edit existing pitches
- Delete pitches
- View all pitches in dashboard
- Track pitch status

### ✅ Investor Features
- Browse all published pitches
- View detailed pitch information
- Register interest in pitches with optional message
- Track all registered interests in dashboard
- View interest status (pending/accepted/declined)

### ✅ Pitch Pages
- Beautiful, responsive pitch display
- Company information and metrics
- Founder profile section
- Interest registration for investors
- Status indicators
- Public browsing (published pitches)
- Private viewing for founders (draft pitches)

### ✅ Database & Security
- Supabase PostgreSQL database
- Row Level Security (RLS) enabled
- Secure policies for data access
- Automatic profile creation on signup
- Proper foreign key relationships
- Indexed for performance

### ✅ Modern UI/UX
- Responsive design (mobile, tablet, desktop)
- Purple/blue gradient theme (matching SeedLegals style)
- Clean, modern interface
- Smooth animations and transitions
- Intuitive navigation
- Professional card layouts

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Database**: Supabase (PostgreSQL)
- **Authentication**: Supabase Auth
- **Styling**: Tailwind CSS
- **UI Components**: Radix UI
- **Icons**: Lucide React

## Project Structure

```
pitch/
├── app/                          # Next.js app directory
│   ├── dashboard/               # User dashboards
│   │   └── page.tsx            # Role-based dashboard router
│   ├── login/                   # Authentication
│   │   └── page.tsx            # Login page
│   ├── signup/                  # Registration
│   │   └── page.tsx            # Signup with role selection
│   ├── pitches/                 # Pitch pages
│   │   ├── page.tsx            # Browse all pitches
│   │   ├── create/             # Create new pitch
│   │   │   └── page.tsx
│   │   └── [id]/               # Dynamic pitch routes
│   │       ├── page.tsx        # View pitch
│   │       └── edit/           # Edit pitch
│   │           └── page.tsx
│   ├── globals.css             # Global styles
│   ├── layout.tsx              # Root layout
│   └── page.tsx                # Homepage
│
├── components/                  # React components
│   ├── ui/                     # Reusable UI components
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   ├── input.tsx
│   │   ├── label.tsx
│   │   ├── select.tsx
│   │   ├── textarea.tsx
│   │   └── avatar.tsx
│   ├── FounderDashboard.tsx    # Founder dashboard
│   ├── InvestorDashboard.tsx   # Investor dashboard
│   └── RegisterInterestButton.tsx # Interest registration
│
├── lib/                         # Utility functions
│   ├── supabase/               # Supabase configuration
│   │   ├── client.ts           # Client-side Supabase
│   │   ├── server.ts           # Server-side Supabase
│   │   └── database.types.ts   # TypeScript types
│   └── utils.ts                # Helper functions
│
├── supabase/                    # Database
│   └── schema.sql              # Database schema & RLS
│
├── middleware.ts                # Auth middleware
├── tailwind.config.ts          # Tailwind configuration
├── tsconfig.json               # TypeScript configuration
├── next.config.js              # Next.js configuration
├── package.json                # Dependencies
├── README.md                   # Project documentation
├── SETUP.md                    # Detailed setup guide
├── QUICKSTART.md               # Quick start guide
└── .env.example                # Environment variables template
```

## Database Schema

### profiles
- User information and role
- Linked to Supabase Auth
- Fields: id, email, full_name, role, avatar_url, company, location, bio

### pitches
- Startup pitch information
- Created by founders
- Fields: id, founder_id, company_name, tagline, description, industry, stage, funding_goal, location, website, logo_url, status

### interests
- Investor interest registrations
- Links investors to pitches
- Fields: id, pitch_id, investor_id, message, status

## Security Features

- Row Level Security (RLS) on all tables
- Users can only modify their own data
- Published pitches are publicly viewable
- Draft pitches only visible to owner
- Interests only visible to investor and pitch founder
- Secure authentication with Supabase
- Environment variables for sensitive data

## Design Highlights

Based on the SeedLegals design you provided:
- Purple gradient branding (#6366f1 primary color)
- Clean card-based layouts
- Professional typography
- Responsive grid layouts
- Status badges (draft/published/pending)
- Avatar placeholders with initials
- Smooth hover effects
- Modern button styles

## Next Steps / Future Enhancements

Potential features to add:
- [ ] File upload for company logos
- [ ] Email notifications
- [ ] Pitch analytics (views, interests)
- [ ] Messaging between founders and investors
- [ ] Advanced search and filters
- [ ] Pitch deck uploads
- [ ] Team member profiles
- [ ] Investment tracking
- [ ] Social sharing
- [ ] Admin dashboard

## Getting Started

See `QUICKSTART.md` for a 5-minute setup guide or `SETUP.md` for detailed instructions.

## License

MIT
