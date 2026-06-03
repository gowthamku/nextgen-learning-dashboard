"use client";

import { motion } from "framer-motion";
import { Course } from "../types";
import {
  BookOpen,
  Code,
  Layers,
  Sparkles,
  Layout,
  FileCode,
} from "lucide-react";

export default function CourseCard({
  course,
}: {
  course: Course;
}) {
  const icons = {
    BookOpen,
    Code,
    Layers,
    Sparkles,
    Layout,
    FileCode,
  };

  const Icon =
    icons[course.icon_name as keyof typeof icons] || BookOpen;

  return (
    <article
      className="
        relative
        overflow-hidden
        bg-zinc-900
        border
        border-zinc-800
        rounded-3xl
        p-5
        transition-all
        duration-300
        hover:border-emerald-500/40
        hover:shadow-[0_0_30px_rgba(16,185,129,0.20)]
      "
    >
      {/* Gradient Mesh Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 via-transparent to-cyan-500/5 pointer-events-none" />

      <div className="relative z-10">
        <header className="flex items-center gap-3 mb-4">
          <div className="bg-zinc-800 p-2 rounded-lg">
            <Icon size={22} />
          </div>

          <h2 className="font-semibold text-xl text-white">
            {course.title}
          </h2>
        </header>

        <p className="text-zinc-400 mb-4">
          Progress: {course.progress}%
        </p>

        <div className="w-full bg-zinc-800 h-3 rounded-full overflow-hidden">
          <motion.div
            className="bg-emerald-500 h-3 rounded-full"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: course.progress / 100 }}
            transition={{
              duration: 1.2,
              ease: "easeOut",
            }}
            style={{
              transformOrigin: "left",
            }}
          />
        </div>
      </div>
    </article>
  );
}