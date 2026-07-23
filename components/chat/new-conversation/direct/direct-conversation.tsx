"use client";

import { useState } from "react";

import { useCreateConversation } from "@/hooks/conversations/use-create-conversation";
import { useUserSearch } from "@/hooks/users/use-user-search";

import type { SearchedUser } from "@/types/searched-user";

import { SearchInput } from "../search";
import { SearchResults } from "../search";

type Props = {
  onConversationCreated: () => void;
};

export function DirectConversation({
  onConversationCreated,
}: Props) {
  const [query, setQuery] = useState("");

  const {
    mutateAsync: createConversation,
    isPending,
  } = useCreateConversation();

  const {
    data: users = [],
    isLoading,
  } = useUserSearch(query);

  const handleUserSelect = async (
    user: SearchedUser
  ) => {
    try {
      await createConversation({
        type: "DIRECT",
        participantIds: [user.id],
      });

      onConversationCreated();
    } catch {
      // handled in hook
    }
  };

  return (
    <>
      <SearchInput
        value={query}
        onChange={setQuery}
      />

      <SearchResults
        users={users}
        query={query}
        isLoading={isLoading}
        onSelect={handleUserSelect}
        isPending={isPending}
      />
    </>
  );
}