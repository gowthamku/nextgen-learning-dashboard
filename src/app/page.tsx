import { supabase } from "./lib/supabase";
import Sidebar from "./components/Sidebar";
import HeroTile from "./components/HeroTile";
import ActivityTile from "./components/ActivityTile";
import AnimatedCourseGrid from "./components/AnimatedCourseGrid";
import MobileNav from "./components/MobileNav";
import { Course } from "./types";

export default async function Home() {
  const { data: courses, error } = await supabase
    .from("courses")
    .select("*")
    .returns<Course[]>();

  if (error) {
    return (
      <main className="min-h-screen bg-zinc-950 text-white flex items-center justify-center">
        <h1 className="text-2xl font-bold">
          Failed to load courses
        </h1>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-zinc-950 text-white">
      <div className="flex">
        <aside>
          <Sidebar />
        </aside>

        <section className="flex-1 p-8 md:pb-8 pb-24">
          <section aria-label="Hero Section">
            <HeroTile />
          </section>

          <section
            aria-label="Active Courses"
            className="mt-6"
          >
            <AnimatedCourseGrid courses={courses || []} />
          </section>

          <section
            aria-label="Learning Activity"
            className="mt-8"
          >
            <ActivityTile />
          </section>
        </section>
      </div>

      <MobileNav />
    </main>
  );
}