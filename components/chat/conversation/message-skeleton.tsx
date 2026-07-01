export function MessageSkeleton() {
  return (
    <div className="flex h-full flex-col space-y-3 p-4">
      {Array.from({ length: 8 }).map((_, i) => (
        <div
          key={i}
          className="h-10 w-2/3 animate-pulse rounded bg-muted"
        />
      ))}
    </div>
  );
}