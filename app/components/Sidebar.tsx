"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Home,
  BookOpen,
  BarChart2,
  Settings,
  GraduationCap,
  Menu,
  X,
} from "lucide-react";

const navItems = [
  { id: "dashboard", label: "Dashboard", icon: Home },
  { id: "courses", label: "Courses", icon: BookOpen },
  { id: "analytics", label: "Analytics", icon: BarChart2 },
  { id: "settings", label: "Settings", icon: Settings },
];

// Side menu for navigation (collapses on mobile)
export default function Sidebar() {
  const [activeItem, setActiveItem] = useState("dashboard");
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <>
      {/* Mobile Menu Toggle Button */}
      <button
        onClick={() => setIsSidebarOpen(!isSidebarOpen)}
        className="md:hidden fixed top-4 left-4 z-50 p-2 bg-slate-800 rounded-lg text-slate-300 hover:text-white transition-colors"
      >
        {isSidebarOpen ? (
          <X className="h-5 w-5" />
        ) : (
          <Menu className="h-5 w-5" />
        )}
      </button>

      {/* Sidebar Navigation */}
      <nav
        className={`fixed md:relative left-0 top-0 h-screen md:h-auto md:border-r md:border-slate-700 bg-slate-900 md:bg-slate-900/50 w-64 md:w-20 lg:w-64 transition-all duration-300 z-40 flex flex-col gap-8 p-4 md:py-8 md:px-4 ${
          isSidebarOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
        }`}
      >
        {/* Logo - visible on desktop/tablet */}
        <div className="hidden md:flex items-center justify-center lg:justify-start lg:gap-3">
          <div className="p-2 bg-purple-600 rounded-lg">
            <GraduationCap className="h-6 w-6 text-white" />
          </div>
          <span className="hidden lg:block text-lg font-bold text-white">
            Dashboard
          </span>
        </div>

        {/* Navigation Menu */}
        <ul className="flex flex-col gap-2 flex-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeItem === item.id;

            return (
              <li key={item.id} className="relative">
                <button
                  onClick={() => {
                    setActiveItem(item.id);
                    setIsSidebarOpen(false);
                  }}
                  className={`relative z-10 w-full flex items-center gap-4 px-4 py-3 rounded-lg transition-colors text-sm font-medium justify-center lg:justify-start ${
                    isActive
                      ? "text-white"
                      : "text-slate-400 hover:text-slate-200"
                  }`}
                >
                  <Icon className="h-5 w-5 shrink-0" />
                  <span className="hidden lg:inline">{item.label}</span>

                  {/* Active indicator with spring animation */}
                  {isActive && (
                    <motion.div
                      layoutId="activeIndicator"
                      className="absolute inset-0 bg-purple-600/20 border border-purple-500/50 rounded-lg -z-10"
                      transition={{
                        type: "spring",
                        stiffness: 300,
                        damping: 20,
                      }}
                    />
                  )}
                </button>
              </li>
            );
          })}
        </ul>

        {/* Divider */}
        <div className="hidden md:block h-px bg-slate-700" />

        {/* Footer Info */}
        <div className="hidden md:block text-center lg:text-left">
          <p className="text-xs text-slate-500">Student Dashboard</p>
        </div>
      </nav>

      {/* Mobile Overlay when sidebar is open */}
      {isSidebarOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          onClick={() => setIsSidebarOpen(false)}
          className="fixed inset-0 bg-black/50 z-30 md:hidden"
        />
      )}
    </>
  );
}
