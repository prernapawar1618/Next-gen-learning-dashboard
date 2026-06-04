"use client";

import { motion } from "framer-motion";
import { Calendar } from "lucide-react";

export default function ActivityTile() {
  // Activity for each day over 24 weeks (0 = no activity, 4 = very active)
  const activityData = [
    [0, 1, 0, 2, 0, 3, 1, 0, 0, 1, 4, 2, 1, 0, 0, 2, 1, 3, 0, 1, 2, 0, 1, 0],
    [1, 0, 2, 0, 1, 0, 0, 3, 2, 0, 1, 0, 2, 3, 1, 0, 0, 2, 1, 0, 0, 3, 2, 1],
    [0, 1, 3, 1, 0, 2, 1, 0, 1, 4, 0, 2, 1, 0, 3, 1, 2, 0, 0, 1, 2, 0, 0, 2],
    [2, 0, 0, 2, 1, 0, 3, 2, 0, 1, 2, 0, 0, 1, 2, 0, 1, 3, 2, 0, 1, 4, 1, 0],
    [0, 3, 1, 0, 2, 1, 0, 1, 0, 2, 3, 1, 0, 0, 1, 2, 0, 1, 0, 2, 3, 0, 2, 1],
    [1, 2, 0, 1, 4, 0, 2, 0, 3, 1, 0, 0, 2, 1, 0, 3, 1, 0, 2, 1, 0, 2, 0, 3],
    [0, 0, 2, 1, 0, 3, 1, 2, 0, 0, 1, 2, 4, 1, 0, 0, 2, 1, 3, 0, 1, 0, 1, 0],
  ];

  const days = ["Sun", "", "Tue", "", "Thu", "", "Sat"];
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"];

  // Color gets darker with more activity
  function getActivityColor(level: number) {
    switch (level) {
      case 0:
        return "bg-slate-700";
      case 1:
        return "bg-purple-900";
      case 2:
        return "bg-purple-700";
      case 3:
        return "bg-purple-500";
      case 4:
        return "bg-purple-400";
      default:
        return "bg-slate-700";
    }
  }

  return (
    <motion.article
      whileHover={{ scale: 1.02 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className="col-span-1 md:col-span-2 lg:col-span-3 relative bg-slate-900 border border-slate-700 rounded-xl p-6 overflow-hidden"
    >
      {/* Subtle gradient mesh background */}
      <div className="absolute inset-0 opacity-10 bg-gradient-to-br from-purple-500 via-transparent to-blue-500 pointer-events-none" />

      {/* Header */}
      <div className="relative z-10 flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-slate-800 rounded-lg">
            <Calendar className="h-5 w-5 text-purple-400" />
          </div>
          <h2 className="text-lg font-semibold text-white">
            Learning Activity
          </h2>
        </div>
        <span className="text-xs text-slate-400">Daily contributions</span>
      </div>

      {/* Activity graph */}
      <div className="relative z-10 overflow-x-auto">
        <div className="min-w-max">
          {/* Month labels */}
          <div className="flex justify-between text-xs text-slate-500 mb-3 pl-8 pr-2">
            {months.map((month, i) => (
              <span key={i} className="w-12 text-center">
                {month}
              </span>
            ))}
          </div>

          {/* Grid with days and activity cells */}
          <div className="flex gap-2">
            {/* Day labels on the left */}
            <div className="flex flex-col justify-between text-xs text-slate-500 w-8 h-28">
              {days.map((day, i) => (
                <span key={i} className="text-right pr-2">
                  {day}
                </span>
              ))}
            </div>

            {/* Activity cells */}
            <div className="flex gap-1">
              {activityData[0].map((_, weekIdx) => (
                <div key={weekIdx} className="flex flex-col gap-1">
                  {activityData.map((week, dayIdx) => {
                    const level = week[weekIdx];
                    return (
                      <div
                        key={dayIdx}
                        className={`w-3 h-3 rounded-sm ${getActivityColor(level)} hover:ring-2 ring-purple-400 cursor-pointer transition-all`}
                        title={`${days[dayIdx]}: Activity level ${level}/4`}
                        role="img"
                        aria-label={`${days[dayIdx]}: Activity level ${level} out of 4`}
                        tabIndex={0}
                      />
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Legend */}
      <div className="relative z-10 flex items-center justify-end gap-3 mt-6 pt-4 border-t border-slate-700 text-xs text-slate-400">
        <span>Less</span>
        <div className="flex gap-1">
          <div className="w-2.5 h-2.5 rounded-[2px] bg-slate-700" />
          <div className="w-2.5 h-2.5 rounded-[2px] bg-purple-900" />
          <div className="w-2.5 h-2.5 rounded-[2px] bg-purple-700" />
          <div className="w-2.5 h-2.5 rounded-[2px] bg-purple-500" />
          <div className="w-2.5 h-2.5 rounded-[2px] bg-purple-400" />
        </div>
        <span>More</span>
      </div>
    </motion.article>
  );
}
