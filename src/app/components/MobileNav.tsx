"use client";

import {
  Home,
  BookOpen,
  BarChart3,
  Settings,
} from "lucide-react";

export default function MobileNav() {
  return (
    <nav
      className="
        fixed
        bottom-0
        left-0
        right-0
        md:hidden
        bg-zinc-900
        border-t
        border-zinc-800
        flex
        justify-around
        py-3
        z-50
      "
      aria-label="Mobile Navigation"
    >
      <button aria-label="Dashboard">
        <Home />
      </button>

      <button aria-label="Courses">
        <BookOpen />
      </button>

      <button aria-label="Analytics">
        <BarChart3 />
      </button>

      <button aria-label="Settings">
        <Settings />
      </button>
    </nav>
  );
}