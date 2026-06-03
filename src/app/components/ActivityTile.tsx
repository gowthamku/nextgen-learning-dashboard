export default function ActivityTile() {
  const activity = [
    1, 3, 2, 4, 0, 2, 3,
    4, 2, 1, 3, 2, 4, 1,
  ];

  return (
    <section className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6">
      <header>
        <h2 className="text-xl font-semibold mb-6">
          Learning Activity
        </h2>
      </header>

      <article>
        <div className="flex items-end gap-2 h-32">
          {activity.map((value, index) => (
            <div
              key={index}
              className="bg-emerald-500 rounded-md flex-1"
              style={{
                height: `${value * 20 + 20}px`,
              }}
            />
          ))}
        </div>
      </article>
    </section>
  );
}