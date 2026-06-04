import React from "react";

export default function Loading() {
  return (
    <div className="min-h-screen bg-[#060813] flex flex-col md:flex-row p-4 gap-6 select-none">
      {/* Sidebar Skeleton (Collapsible responsive design mimicking Sidebar.tsx) */}
      <div className="fixed bottom-0 left-0 right-0 z-40 bg-[#090b14] border-t border-zinc-800/80 p-4 flex items-center justify-around 
                      md:relative md:top-0 md:bottom-auto md:left-auto md:right-auto md:border-t-0 md:border-r md:border-zinc-800/80 
                      md:flex-col md:justify-start md:py-8 md:px-4 md:h-[calc(100vh-2rem)] md:m-4 md:rounded-2xl 
                      lg:w-64 md:w-20 animate-pulse"
      >
        <div className="hidden md:block h-8 w-8 bg-zinc-800 rounded-xl mb-8 lg:w-32" />
        <div className="flex md:flex-col gap-4 w-full justify-around md:justify-start">
          {Array.from({ length: 4 }).map((_, idx) => (
            <div key={idx} className="h-10 w-10 md:w-full bg-zinc-900 rounded-xl border border-zinc-800/40" />
          ))}
        </div>
      </div>

      {/* Main Content Area Skeleton */}
      <main className="flex-1 flex flex-col gap-6 md:py-6 overflow-y-auto max-w-7xl mx-auto w-full pb-20 md:pb-0">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full">
          {/* Hero Tile Skeleton */}
          <div className="col-span-1 md:col-span-2 lg:col-span-3 bg-[#0d0f1b] border border-zinc-800/80 rounded-3xl p-8 h-[160px] animate-pulse flex flex-col justify-between">
            <div className="flex flex-col gap-3">
              <div className="h-8 bg-zinc-900 rounded-lg w-1/3" />
              <div className="h-4 bg-zinc-900 rounded-lg w-1/4" />
            </div>
            <div className="h-12 bg-zinc-900 rounded-xl w-32 self-start sm:self-auto sm:absolute sm:right-12 sm:bottom-12" />
          </div>

          {/* Dynamic Course Tiles Skeleton (3 items matching the seed data count) */}
          {Array.from({ length: 3 }).map((_, idx) => (
            <div 
              key={idx} 
              className="col-span-1 bg-[#0d0f1b] border border-zinc-800/80 rounded-2xl p-6 h-[180px] animate-pulse flex flex-col justify-between"
            >
              <div className="flex gap-4">
                <div className="h-12 w-12 bg-zinc-900 rounded-xl" />
                <div className="h-6 bg-zinc-900 rounded-lg w-2/3 mt-3" />
              </div>
              <div className="flex flex-col gap-3 mt-6">
                <div className="flex justify-between">
                  <div className="h-3 bg-zinc-900 rounded w-12" />
                  <div className="h-3 bg-zinc-900 rounded w-8" />
                </div>
                <div className="w-full h-2 bg-zinc-900 rounded-full" />
              </div>
            </div>
          ))}

          {/* Activity Tile Skeleton */}
          <div className="col-span-1 md:col-span-2 lg:col-span-3 bg-[#0d0f1b] border border-zinc-800/80 rounded-3xl p-6 h-[260px] animate-pulse flex flex-col justify-between">
            <div className="flex items-center gap-3">
              <div className="h-9 w-9 bg-zinc-900 rounded-lg" />
              <div className="h-5 bg-zinc-900 rounded-lg w-32" />
            </div>
            <div className="h-24 bg-zinc-900 rounded-2xl w-full" />
            <div className="flex justify-between items-center border-t border-zinc-800/40 pt-4">
              <div className="h-4 bg-zinc-900 rounded w-48" />
              <div className="h-3 bg-zinc-900 rounded w-32" />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
