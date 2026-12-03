# Expense Tracker

A full-stack expense tracker built with React, Supabase (auth + database), and Tailwind CSS.

**Live demo:** https://expense-tracker-beta-silk-34.vercel.app/
**Demo login:** demo@example.com / testing1234 (sample data only)

## Features
- Email/password authentication
- Add, edit, delete expenses
- Filter by category, sort by date/amount
- Spending breakdown chart by category
- Row Level Security — each user only sees their own data
- Responsive design

## Tech Stack
React (Vite) · Supabase · Tailwind CSS · Recharts · Vercel

## Local Setup

1. Install dependencies:
   ```
   npm install
   ```

2. Create a Supabase project at supabase.com

3. In the Supabase SQL Editor, run the contents of `supabase_schema.sql`
   to create the table and security policies.

4. Copy `.env.example` to `.env` and fill in your Supabase URL and anon key
   (found in Supabase Dashboard > Settings > API):
   ```
   cp .env.example .env
   ```

5. Run the dev server:
   ```
   npm run dev
   ```

## Deployment (Vercel)

1. Push this project to a GitHub repo
2. Import the repo in Vercel
3. Add environment variables in Vercel project settings:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
4. In Supabase, open Authentication > URL Configuration and set the Site URL to your
   Vercel address, so confirmation and password-reset emails link to the live app
   instead of localhost
5. Deploy

## A technical decision worth mentioning

Used Supabase Row Level Security policies (rather than filtering in application
code alone) to enforce per-user data isolation at the database level — so even
if a bug slipped into the frontend, one user's data can never leak to another.
