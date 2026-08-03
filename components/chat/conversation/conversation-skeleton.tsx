const CONVERSATION_SKELETON_COUNT = 8;

export function ConversationSkeleton() {
  return (
    <div className="space-y-3 p-3">
      {Array.from({
        length: CONVERSATION_SKELETON_COUNT,
      }).map((_, index) => (
        <div
          key={index}
          className="flex items-center gap-3"
        >
          <div className="h-12 w-12 animate-pulse rounded-full bg-muted" />

          <div className="flex-1 space-y-2">
            <div className="h-4 w-32 animate-pulse rounded bg-muted" />

            <div className="h-3 w-48 animate-pulse rounded bg-muted" />
          </div>
        </div>
      ))}
    </div>
  );
}