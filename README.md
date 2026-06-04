# Next-Gen Learning Dashboard

A modern and responsive learning dashboard built with Next.js, TypeScript, Supabase, Tailwind CSS, and Framer Motion. The application provides a clean student-focused experience with animated course progress tracking, learning activity visualization, and a scalable component architecture.

## Live Demo

https://next-gen-learning-dashboard-smoky.vercel.app/

## GitHub Repository

https://github.com/prernapawar1618/Next-gen-learning-dashboard

---

## Features

* Responsive dashboard layout for desktop, tablet, and mobile devices
* Course progress tracking with animated progress indicators
* Learning activity heatmap visualization
* Modern dark-themed UI with gradient accents
* Smooth page and component animations using Framer Motion
* Real-time data fetched from Supabase
* Loading states and optimized user experience
* Production-ready deployment on Vercel

---

## Tech Stack

* Next.js (App Router)
* TypeScript
* Tailwind CSS
* Framer Motion
* Supabase
* Vercel

---

## Project Structure

```text
app/
├── components/
│   ├── ActivityTile.tsx
│   ├── BentoGrid.tsx
│   ├── CourseTile.tsx
│   ├── HeroTile.tsx
│   └── Sidebar.tsx
├── lib/
│   └── supabase.ts
├── types/
│   └── index.ts
├── globals.css
├── layout.tsx
├── loading.tsx
└── page.tsx
```

---

## Database Setup

Create a table named `courses` in Supabase:

```sql
create table courses (
  id uuid default gen_random_uuid() primary key,
  title text not null,
  progress integer not null default 0,
  icon_name text not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);
```

### Seed Data

```sql
insert into courses (title, progress, icon_name) values
  ('Advanced React Patterns', 75, 'Cpu'),
  ('Data Structures & Algorithms', 45, 'Terminal'),
  ('UI/UX Design Systems', 90, 'Sparkles');
```

---

## Environment Variables

Create a `.env.local` file using the provided `.env.example` template:

```env
NEXT_PUBLIC_SUPABASE_URL=your-supabase-project-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
```

---

## Installation

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open:

```text
http://localhost:3000
```

---

## Implementation Highlights

### Responsive Design

* Desktop: Full sidebar navigation and multi-column dashboard layout
* Tablet: Compact navigation and adaptive grid system
* Mobile: Optimized single-column experience

### Performance & UX

* Component-based architecture for maintainability
* Smooth spring-based animations using Framer Motion
* Semantic HTML structure for accessibility
* Reusable dashboard components and clean code organization

### Data Integration

* Course data is stored and managed in Supabase
* Dynamic rendering of course progress and dashboard content
* Environment-based configuration for secure deployment

---

## Deployment

This project is deployed on Vercel and can be redeployed automatically through GitHub integration.

```bash
npm run build
```

Production build has been verified successfully before deployment.

---

## Author

Prerna Pawar

Frontend Developer | UI/UX Enthusiast | MCA Graduate
