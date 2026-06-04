"use client";

import { motion } from "framer-motion";
import * as Icons from "lucide-react";
import { Course } from "../types";

interface CourseTileProps {
  course: Course;
}

// Show the right icon for each course
function CourseIcon({ name, className }: { name: string; className?: string }) {
  const IconComponent = (Icons as Record<string, unknown>)[name] as
    | React.ComponentType<{ className?: string }>
    | undefined;
  // Use book icon if the one we want doesn't exist
  return IconComponent ? (
    <IconComponent className={className} />
  ) : (
    <Icons.BookOpen className={className} />
  );
}

export default function CourseTile({ course }: CourseTileProps) {
  const { title, progress, icon_name } = course;

  return (
    <motion.article
      whileHover={{ scale: 1.02 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className="col-span-1 relative bg-slate-900/80 border border-slate-700/60 hover:border-purple-500/60 rounded-xl p-5 overflow-hidden group transition-all duration-300 mb-1"
    >
      {/* Subtle colorful background */}
      <div className="absolute inset-0 opacity-15 bg-gradient-to-br from-purple-500 via-transparent to-blue-500 pointer-events-none" />

      {/* Course icon */}
      <div className="relative z-10 mb-3">
        <div className="inline-flex p-2.5 bg-slate-800/60 hover:bg-slate-800 rounded-lg text-slate-400 group-hover:text-purple-300 transition-colors duration-300">
          <CourseIcon name={icon_name} className="h-6 w-6" />
        </div>
      </div>

      {/* Title */}
      <h3 className="relative z-10 text-lg font-semibold text-white mb-6 leading-snug">
        {title}
      </h3>

      {/* Progress section */}
      <div className="relative z-10 space-y-2">
        <div className="flex justify-between items-end text-sm">
          <span className="text-slate-400 text-xs uppercase tracking-wide font-medium">
            Progress
          </span>
          <span className="font-bold text-purple-400">{progress}%</span>
        </div>

        {/* Progress bar */}
        <div className="w-full bg-slate-800/60 rounded-full h-2 overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="h-full bg-gradient-to-r from-purple-500 to-blue-400"
          />
        </div>
      </div>
    </motion.article>
  );
}
