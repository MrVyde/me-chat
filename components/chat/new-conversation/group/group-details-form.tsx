"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

import type { SearchedUser } from "@/types/searched-user";

import { SelectedMembers } from "./selected-members";

type Props = {
  groupMembers: SearchedUser[];

  groupName: string;
  groupDescription: string;

  isPending: boolean;

  onGroupNameChange: (
    value: string
  ) => void;

  onGroupDescriptionChange: (
    value: string
  ) => void;

  onCreate: () => void;
};

export function GroupDetailsForm({
  groupMembers,
  groupName,
  groupDescription,
  isPending,
  onGroupNameChange,
  onGroupDescriptionChange,
  onCreate,
}: Props) {
  const canCreate =
    groupName.trim().length > 0;

  return (
    <div className="space-y-5">
      <SelectedMembers
        users={groupMembers}
      />

      <div className="space-y-2">
        <label className="text-sm font-medium">
          Group Name
        </label>

        <Input
          disabled={isPending}
          placeholder="Study Group"
          value={groupName}
          onChange={(event) =>
            onGroupNameChange(
              event.target.value
            )
          }
          onKeyDown={(event) => {
            if (
              event.key ===
                "Enter" &&
              canCreate &&
              !isPending
            ) {
              event.preventDefault();
              onCreate();
            }
          }}
        />
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium">
          Description
        </label>

        <Textarea
          disabled={isPending}
          rows={3}
          placeholder="What's this group about?"
          value={groupDescription}
          onChange={(event) =>
            onGroupDescriptionChange(
              event.target.value
            )
          }
        />
      </div>

      <Button
        className="w-full"
        disabled={
          !canCreate ||
          isPending
        }
        onClick={onCreate}
      >
        {isPending
          ? "Creating..."
          : "Create Group"}
      </Button>
    </div>
  );
}