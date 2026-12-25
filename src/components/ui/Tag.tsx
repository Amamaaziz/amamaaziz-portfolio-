export function Tag({ children }: { children: React.ReactNode }) {
  return (
    <span className="rounded-full bg-lavender-soft/50 px-3 py-1 text-xs font-medium text-purple-deep dark:bg-purple-dark dark:text-lavender-soft">
      {children}
    </span>
  );
}