import { cn } from "@/lib/utils";

type AvatarProps = {
  src?: string | null;
  alt?: string;
  fallback?: string;
  className?: string;
};

export function Avatar({
  src,
  alt,
  fallback = "?",
  className,
}: AvatarProps) {
  return (
    <div
      className={cn(
        "h-10 w-10 rounded-full bg-zinc-200 dark:bg-zinc-800 flex items-center justify-center overflow-hidden",
        className
      )}
    >
      {src ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={src}
          alt={alt || "avatar"}
          className="h-full w-full object-cover"
        />
      ) : (
        <span className="text-sm font-medium text-zinc-600 dark:text-zinc-300">
          {fallback}
        </span>
      )}
    </div>
  );
}