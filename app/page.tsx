import React, { Suspense } from "react";
import Sidebar from "./components/Sidebar";
import BentoGrid from "./components/BentoGrid";
import HeroTile from "./components/HeroTile";
import CourseTile from "./components/CourseTile";
import ActivityTile from "./components/ActivityTile";
import { ErrorBoundary } from "./components/ErrorBoundary";
import { supabase } from "./lib/supabase";
import { Course } from "./types";

// Refresh data every time the page loads
export const revalidate = 0;

// Fetch courses from database
async function CourseList() {
  // Make sure Supabase is set up
  const isPlaceholderUrl =
    !process.env.NEXT_PUBLIC_SUPABASE_URL ||
    process.env.NEXT_PUBLIC_SUPABASE_URL.includes("placeholder-url");

  if (isPlaceholderUrl) {
    throw new Error("Supabase is not configured. Check your .env file.");
  }

  // Get courses from database
  const { data, error } = await supabase
    .from("courses")
    .select("*")
    .order("created_at", { ascending: true });

  // Check if we got the data
  if (error || !data || data.length === 0) {
    throw new Error(error?.message || "No courses found in database");
  }

  // Show all courses
  return (
    <>
      {data.map((course: Course) => (
        <CourseTile key={course.id} course={course} />
      ))}
    </>
  );
}

// Loading animation while courses are coming
function CourseSkeleton() {
  return (
    <>
      {Array.from({ length: 3 }).map((_, idx) => (
        <div
          key={idx}
          className="col-span-1 bg-slate-800 border border-slate-700 rounded-xl p-6 h-[200px] animate-pulse"
        >
          <div className="flex gap-4 mb-6">
            <div className="h-12 w-12 bg-slate-700 rounded-lg" />
            <div className="h-6 bg-slate-700 rounded w-2/3" />
          </div>
          <div className="space-y-3">
            <div className="h-3 bg-slate-700 rounded w-1/3" />
            <div className="h-2 bg-slate-700 rounded-full w-full" />
          </div>
        </div>
      ))}
    </>
  );
}

export default function Home() {
  // Student profile data
  const studentName = "Alex";
  const streakCount = 5;

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col md:flex-row">
      {/* Left Sidebar Navigation - Collapsible */}
      <Sidebar />

      {/* Main Content Area - Bento Grid Layout */}
      <main className="flex-1 flex flex-col p-4 md:p-8 overflow-y-auto pb-20 md:pb-6">
        <ErrorBoundary>
          <BentoGrid>
            {/* Hero Tile: Welcome greeting + Daily streak */}
            <HeroTile name={studentName} streakCount={streakCount} />

            {/* Course Tiles: Dynamic tiles fetched from Supabase */}
            <Suspense fallback={<CourseSkeleton />}>
              <CourseList />
            </Suspense>

            {/* Activity Tile: Contribution graph */}
            <ActivityTile />
          </BentoGrid>
        </ErrorBoundary>
      </main>
    </div>
  );
}
