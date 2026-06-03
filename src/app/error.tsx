"use client";

export default function Error({
  error,
  reset,
}: {
  error: Error;
  reset: () => void;
}) {
  return (
    <main className="min-h-screen bg-zinc-950 text-white flex items-center justify-center p-6">
      <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8 text-center max-w-md w-full">
        <h1 className="text-2xl font-bold mb-3">
          Something went wrong
        </h1>

        <p className="text-zinc-400 mb-6">
          We couldn't load the dashboard data.
          Please try again.
        </p>

        <button
          onClick={() => reset()}
          className="px-5 py-2 bg-emerald-500 hover:bg-emerald-600 rounded-xl font-medium transition-colors"
        >
          Try Again
        </button>
      </div>
    </main>
  );
}