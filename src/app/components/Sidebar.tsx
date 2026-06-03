"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Home,
  BookOpen,
  BarChart3,
  Settings,
} from "lucide-react";

const items = [
  { name: "Dashboard", icon: Home },
  { name: "Courses", icon: BookOpen },
  { name: "Analytics", icon: BarChart3 },
  { name: "Settings", icon: Settings },
];

export default function Sidebar() {
  const [active, setActive] = useState("Dashboard");

  return (
    <aside
      className="
        hidden
        md:flex
        flex-col
        min-h-screen
        bg-zinc-900
        border-r
        border-zinc-800
        p-4
        w-20
        lg:w-64
      "
    >
      <header>
        <h2 className="text-xl font-bold text-white mb-10 text-center lg:text-left">
          <span className="hidden lg:block">NextGen</span>
          <span className="lg:hidden">N</span>
        </h2>
      </header>

      <nav aria-label="Sidebar Navigation" className="space-y-2">
        {items.map((item) => {
          const Icon = item.icon;

          return (
            <button
              key={item.name}
              onClick={() => setActive(item.name)}
              aria-label={item.name}
              className="
                relative
                flex
                items-center
                justify-center
                lg:justify-start
                gap-3
                w-full
                px-4
                py-3
                rounded-xl
              "
            >
              {active === item.name && (
                <motion.div
                  layoutId="sidebar-highlight"
                  className="
                    absolute
                    inset-0
                    bg-emerald-500/10
                    border
                    border-emerald-500/20
                    rounded-xl
                  "
                  transition={{
                    type: "spring",
                    stiffness: 300,
                    damping: 20,
                  }}
                />
              )}

              <Icon
                size={20}
                className="relative z-10 text-white"
              />

              <span className="relative z-10 hidden lg:block text-white">
                {item.name}
              </span>
            </button>
          );
        })}
      </nav>
    </aside>
  );
}