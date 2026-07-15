import { LucideIcon } from "lucide-react";

type EmptyStateProps = {
  title: string;
  description?: string;
    icon?: LucideIcon;
};


export function EmptyState({
  title,
  description,
  icon: Icon,
}: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center h-full text-center px-6">
      {Icon && (
        <Icon className="w-10 h-10 text-zinc-400 mb-3" />
      )}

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