export default function AdminLoading() {
  return (
    <div className="space-y-6 animate-pulse">
      <div className="space-y-2">
        <div className="h-8 w-48 rounded-xl bg-lavender-soft/50 dark:bg-purple-dark" />
        <div className="h-4 w-72 rounded-full bg-lavender-soft/35 dark:bg-purple-dark/70" />
      </div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="h-28 rounded-card border border-line bg-surface" />
        ))}
      </div>
      <div className="h-72 rounded-card border border-line bg-surface" />
    </div>
  );
}
