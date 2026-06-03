export default function Loading() {
  return (
    <main className="min-h-screen bg-zinc-950 text-white p-8">
      <div className="animate-pulse">

        {/* Hero Skeleton */}
        <div className="bg-zinc-900 rounded-3xl h-40 mb-6" />

        {/* Course Cards Skeleton */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

          <div className="bg-zinc-900 rounded-3xl h-48" />
          <div className="bg-zinc-900 rounded-3xl h-48" />
          <div className="bg-zinc-900 rounded-3xl h-48" />

          <div className="bg-zinc-900 rounded-3xl h-48" />
          <div className="bg-zinc-900 rounded-3xl h-48" />
          <div className="bg-zinc-900 rounded-3xl h-48" />

        </div>

        {/* Activity Skeleton */}
        <div className="bg-zinc-900 rounded-3xl h-40 mt-6" />

      </div>
    </main>
  );
}