# MentorOps

A production-style educational consultancy management dashboard for academic mentors.

## Stack

- Next.js 15 App Router
- TypeScript
- Tailwind CSS
- shadcn-inspired local UI primitives
- Framer Motion
- Recharts
- React Hook Form + Zod
- Zustand
- Supabase Auth and relational schema

## Feature Areas

- Dashboard with daily schedule, attendance actions, student alerts, performance charts and quick actions
- Student list with search, sorting, status chips and responsive table layout
- Detailed student profile with progress, session history, notes, study plan tasks and attachments
- Calendar week view with session blocks, status colors and quick-edit queue
- Attendance operations and cancellation analytics
- Analytics page with attendance, volume, progress, cancellation and heatmap visualizations
- Study planning page with weekly task tracking
- In-app notifications and reminder inbox
- Settings for profile, calendar defaults, language, theme and notifications
- Supabase-ready auth pages for login, signup and password reset
- Full RTL toggle for Persian/Farsi workflows

## Getting Started

Install dependencies and run the development server:

```bash
npm install
npm run dev
```

Then open `http://localhost:3000`.

## Supabase

1. Create a Supabase project.
2. Run `supabase/schema.sql` in the SQL editor.
3. Add these environment variables:

```bash
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
```

The current app uses mock data for the operational UI so the product can be reviewed immediately. The schema and service boundaries are ready for replacing mock data with Supabase queries.
