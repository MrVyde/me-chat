"use client";

import type { SearchedUser } from "@/types/searched-user";

import { EmptyState } from "@/components/ui/empty-state";
import { Skeleton } from "@/components/ui/skeleton";

import { SearchResultItem } from "./search-result-item";
import { SEARCH } from "@/lib/constants/query";


type SearchResultsProps = {
  users: SearchedUser[];
  isLoading: boolean;
  query: string;
  onSelect?: (user: SearchedUser) => void;
  isPending?: boolean;
  selectedUserIds?: string[];

};

export function SearchResults({
  users,
  isLoading,
  query,
  onSelect,
  isPending,
  selectedUserIds = [],
}: SearchResultsProps) {
  if (query.trim().length < SEARCH.MIN_QUERY_LENGTH) {
    return (
      <EmptyState
        title="Search for users"
        description="Start typing to find people on MeChat."
      />
    );
  }

  if (isLoading) {
    return (
      <div className="space-y-3 p-3">
        {Array.from({ length: 5 }).map((_, index) => (
          <div
            key={index}
            className="flex items-center gap-3"
          >
            <Skeleton className="h-10 w-10 rounded-full" />

            <div className="space-y-2">
              <Skeleton className="h-4 w-32" />
              <Skeleton className="h-3 w-24" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (users.length === 0) {
    return (
      <EmptyState
        title="No users found"
        description="Try searching with another username."
      />
    );
  }

  return (
    <div className="space-y-1 p-2">
      {users.map((user) => (
        <SearchResultItem
          key={user.id}
          user={user}
          onSelect={onSelect}
          isPending={isPending}
          selected={selectedUserIds.includes(user.id)}
        />
      ))}
    </div>
  );
}