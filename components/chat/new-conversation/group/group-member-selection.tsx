"use client";

import { useMemo, useState } from "react";

import { Button } from "@/components/ui/button";

import { useUserSearch } from "@/hooks/users/use-user-search";

import type { SearchedUser } from "@/types/searched-user";

import {
  SearchInput,
  SearchResults,
} from "../search";

import { SelectedMembers } from "./selected-members";

type Props = {
  groupMembers: SearchedUser[];

  onGroupMembersChange: (
    users: SearchedUser[]
  ) => void;

  onNext: () => void;
};

export function GroupMemberSelection({
  groupMembers,
  onGroupMembersChange,
  onNext,
}: Props) {
  const [query, setQuery] = useState("");

  const {
    data: users = [],
    isLoading,
  } = useUserSearch(query);

  const selectedUserIds = useMemo(
    () =>
      groupMembers.map(
        ({ id }) => id
      ),
    [groupMembers]
  );

  const availableUsers = useMemo(
    () =>
      users.filter(
        (user) =>
          !selectedUserIds.includes(
            user.id
          )
      ),
    [users, selectedUserIds]
  );

  const handleMemberSelect = (
    user: SearchedUser
  ) => {
    onGroupMembersChange([
      ...groupMembers,
      user,
    ]);

    setQuery("");
  };

  const handleMemberRemove = (
    userId: string
  ) => {
    onGroupMembersChange(
      groupMembers.filter(
        (user) => user.id !== userId
      )
    );
  };

  const canContinue =
    groupMembers.length >= 2;

  return (
    <div className="space-y-4">
      <SearchInput
        value={query}
        onChange={setQuery}
      />

      <SelectedMembers
        users={groupMembers}
        onRemove={handleMemberRemove}
      />

      <SearchResults
        users={availableUsers}
        query={query}
        isLoading={isLoading}
        onSelect={handleMemberSelect}
        selectedUserIds={
          selectedUserIds
        }
      />

      <Button
        className="w-full"
        disabled={!canContinue}
        onClick={onNext}
      >
        Next
      </Button>
    </div>
  );
}