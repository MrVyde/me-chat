"use client";

import { UserAvatar } from "@/components/shared/user-avatar";
import type { SearchedUser } from "@/types/searched-user";
import { cn } from "@/lib/utils";

type SearchResultItemProps = {
  user: SearchedUser;
  onSelect?: (user: SearchedUser) => void;
  isPending?: boolean;
  selected?: boolean;
};

export function SearchResultItem({
  user,
  onSelect,
  isPending,
  selected = false,
}: SearchResultItemProps) {
  return (
    <button
    type="button"
    disabled={isPending}
    onClick={() => onSelect?.(user)}
    className={cn(
        `
        flex w-full items-center gap-3
        rounded-lg p-3
        text-left
        transition
        disabled:pointer-events-none
        disabled:opacity-50
        hover:bg-muted
        `,
        selected && "bg-muted"
    )}
    >
      <div className="relative">
        <UserAvatar
          name={user.profile.displayName}
          avatarUrl={null}
           size={44}
        />

        {user.isOnline && (
          <span
            className="
              absolute
              bottom-0
              right-0
              h-3
              w-3
              rounded-full
              border-2
              border-background
              bg-green-500
            "
          />
        )}
      </div>

      <div className="min-w-0 flex-1">
        <span className="font-medium">
          {user.profile.displayName}
        </span>

        <span className="text-sm text-muted-foreground">
          @{user.username}
        </span>

        {!user.isOnline && user.lastSeenAt && (
          <span className="text-xs text-muted-foreground">
            Last seen{" "}
            {new Date(
              user.lastSeenAt
            ).toLocaleString()}
          </span>
        )}
      </div>
    </button>
  );
}