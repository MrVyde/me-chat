"use client";

import type { SearchedUser } from "@/types/searched-user";

import { SelectedMemberItem } from "./selected-member-item";

type Props = {
  users: SearchedUser[];
  onRemove?: (
    userId: string
  ) => void;
};

export function SelectedMembers({
  users,
  onRemove,
}: Props) {
  if (users.length === 0) {
    return null;
  }

  return (
    <div className="space-y-2">
      <h3 className="text-sm font-medium">
        Selected ({users.length})
      </h3>

      <div className="flex flex-wrap gap-2">
        {users.map((user) => (
          <SelectedMemberItem
            key={user.id}
            user={user}
            onRemove={onRemove}
          />
        ))}
      </div>
    </div>
  );
}