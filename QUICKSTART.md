# Quick Start Guide

Get PitchHub running in 5 minutes!

## 1. Install Dependencies (1 min)

```bash
npm install
```

## 2. Set Up Supabase (2 min)

1. Create account at [supabase.com](https://supabase.com)
2. Create new project
3. Copy your project URL and anon key from Settings > API
4. Create `.env.local`:

```bash
NEXT_PUBLIC_SUPABASE_URL=your_url_here
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_key_here
```

## 3. Set Up Database (1 min)

1. Go to SQL Editor in Supabase
2. Copy contents of `supabase/schema.sql`
3. Paste and run in SQL Editor

## 4. Run the App (1 min)

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Done! 🎉

- Sign up as a **Founder** to create pitches
- Sign up as an **Investor** to browse and register interest

## Need Help?

See `SETUP.md` for detailed instructions.
