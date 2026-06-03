"use client";

import { motion, Variants } from "framer-motion";
import CourseCard from "./CourseCard";
import { Course } from "../types";

const containerVariants: Variants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 30,
  },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      stiffness: 300,
      damping: 20,
    },
  },
};

export default function AnimatedCourseGrid({
  courses,
}: {
  courses: Course[];
}) {
  return (
    <motion.section
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-6"
      aria-label="Course Grid"
    >
      {courses.map((course) => (
        <motion.div
          key={course.id}
          variants={itemVariants}
          whileHover={{
            scale: 1.02,
          }}
          transition={{
            type: "spring",
            stiffness: 300,
            damping: 20,
          }}
        >
          <CourseCard course={course} />
        </motion.div>
      ))}
    </motion.section>
  );
}