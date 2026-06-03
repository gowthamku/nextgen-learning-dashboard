import { Flame } from "lucide-react";

export default function HeroTile() {
  return (
    <section className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8 flex justify-between items-center">
      <header>
        <h1 className="text-4xl font-bold text-white">
          Welcome Back, Gowtham 👋
        </h1>

        <p className="text-zinc-400 mt-2">
          Keep your learning streak alive.
        </p>
      </header>

      <aside className="flex items-center gap-2 bg-orange-500/10 border border-orange-500/20 px-4 py-2 rounded-xl">
        <Flame
          className="text-orange-400"
          size={22}
        />

        <span className="font-semibold text-orange-300">
          12 Day Streak
        </span>
      </aside>
    </section>
  );
}