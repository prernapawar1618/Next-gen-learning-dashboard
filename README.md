# Student Learning Dashboard

A modern student dashboard with a responsive grid layout, smooth animations, dark theme, and real data from Supabase.

## Getting Started

### 1. Database Setup

Create a table named `courses` in your Supabase PostgreSQL database with the following schema:

```sql
create table courses (
  id uuid default gen_random_uuid() primary key,
  title text not null,
  progress integer not null default 0,
  icon_name text not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);
```

### 2. Seed Data

Insert mock rows into the `courses` table:

```sql
insert into courses (title, progress, icon_name) values
  ('Advanced React Patterns', 75, 'Cpu'),
  ('Data Structures & Algorithms', 45, 'Terminal'),
  ('UI/UX Design Systems', 90, 'Sparkles');
```

### 3. Environment Configuration

Create a `.env` or `.env.local` file in the root directory (based on [.env.example](.env.example)):

```bash
NEXT_PUBLIC_SUPABASE_URL=your-supabase-project-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
```

### 4. Running the Development Server

Install dependencies and run:

```bash
npm install
npm run dev
```

---

## How It's Built

- **Clean Structure**: The page uses proper HTML elements (`<nav>` for menu, `<main>` for content, `<article>` for cards) instead of messy divs.
- **Grid Layout**: The dashboard uses a grid that arranges tiles nicely:
  - Big welcome card at the top
  - Course cards in the middle
  - Activity chart below
- **Works on All Devices**:
  - Desktop: Full grid with sidebar menu
  - Tablet: Sidebar shows only icons, 2 columns
  - Mobile: Single column, hamburger menu
- **Dark Theme**: Purple and blue colors on dark background for a modern look.

---

## Parts of the App

- **Main page** (`page.tsx`): Loads course data from database and shows the dashboard
- **Sidebar**: Navigation menu (collapses on smaller screens)
- **BentoGrid**: Container that animates tiles when the page loads
- **HeroTile**: Welcome card with your name and streak counter
- **CourseTile**: Individual course cards with progress bars
- **ActivityTile**: Chart showing your activity over time

---

## What We Did

1. **Smooth Animations**: Cards fade in and slide up when the page loads, without causing the page to jump around
2. **Natural Feel**: Used spring physics so animations feel bouncy and smooth, like real-world physics
3. **No Wasted Files**: Kept only the necessary components and removed unused code
4. **Real Data**: Courses are fetched from your Supabase database, not hardcoded
5. **Works Everywhere**: You can deploy to Vercel and it just works
