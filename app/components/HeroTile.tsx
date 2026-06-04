"use client";

import { motion } from "framer-motion";
import { Flame } from "lucide-react";

interface HeroTileProps {
  name: string;
  streakCount: number;
}

export default function HeroTile({ name, streakCount }: HeroTileProps) {
  return (
    <motion.article
      whileHover={{ scale: 1.02 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className="col-span-1 md:col-span-2 lg:col-span-3 bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 border border-purple-500/20 rounded-2xl p-8 text-white"
    >
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
        {/* Welcome message */}
        <div className="flex-1">
          <h1 className="text-4xl font-bold mb-2">
            Welcome back, <span className="text-purple-400">{name}</span>
          </h1>
          <p className="text-slate-300 text-base">
            Keep up with your courses and continue your learning streak.
          </p>
        </div>

        {/* Show day streak */}
        <div className="flex items-center gap-3 bg-slate-800/50 border border-purple-500/30 rounded-lg px-6 py-4 backdrop-blur-sm">
          <Flame className="h-6 w-6 text-orange-400" fill="currentColor" />
          <div>
            <div className="text-2xl font-bold">{streakCount}</div>
            <div className="text-xs text-slate-400">day streak</div>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
