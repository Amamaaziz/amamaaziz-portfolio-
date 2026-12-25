export function AdminPageTitle({ title, description }: { title: string; description?: string }) {
  return (
    <div>
      <h1 className="font-display text-3xl">{title}</h1>
      {description && <p className="mt-1 text-muted">{description}</p>}
    </div>
  );
}