type EmptyStateProps = {
  title: string;
  description?: string;
};

export function EmptyState({
  title,
  description,
}: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center h-full text-center px-6">
      <h2 className="text-lg font-semibold text-zinc-900 dark:text-white">
        {title}
      </h2>

      {description && (
        <p className="text-sm text-zinc-500 mt-2">
          {description}
        </p>
      )}
    </div>
  );
}