import { Container } from "@/components/ui/Container";

export default function PublicLoading() {
  return (
    <Container className="py-24">
      <div className="space-y-6 animate-pulse">
        <div className="h-4 w-28 rounded-full bg-lavender-soft/60 dark:bg-purple-dark" />
        <div className="h-12 w-2/3 max-w-lg rounded-2xl bg-lavender-soft/50 dark:bg-purple-dark" />
        <div className="h-5 w-1/2 max-w-md rounded-full bg-lavender-soft/40 dark:bg-purple-dark/70" />
        <div className="grid gap-6 pt-8 md:grid-cols-2 lg:grid-cols-3">
          {[0, 1, 2].map((i) => (
            <div key={i} className="h-64 rounded-card border border-line bg-surface" />
          ))}
        </div>
      </div>
    </Container>
  );
}
