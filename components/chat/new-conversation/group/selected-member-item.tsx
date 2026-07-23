"use client";

import { X } from "lucide-react";

import { UserAvatar } from "@/components/shared/user-avatar";
import { Button } from "@/components/ui/button";

import type { SearchedUser } from "@/types/searched-user";

type Props = {
  user: SearchedUser;
  onRemove?: (
    userId: string
  ) => void;
};

export function SelectedMemberItem({
  user,
  onRemove,
}: Props) {
  return (
    <div
      className="
        flex
        items-center
        gap-2
        rounded-full
        border
        bg-muted
        px-2
        py-1
      "
    >
      <UserAvatar
        name={user.profile.displayName}
        avatarUrl={null}
        size={28}
      />

      <span className="text-sm">
        {user.profile.displayName}
      </span>

      {onRemove && (
      <Button
        type="button"
        size="icon"
        variant="ghost"
        className="h-6 w-6 rounded-full"
        onClick={() =>
          onRemove(user.id)
        }
      >
        <X className="h-3 w-3" />
      </Button>
      )}
    </div>
  );
}