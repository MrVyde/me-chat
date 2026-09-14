"use client";

import { useState } from "react";

import { useCreateConversation } from "@/hooks/conversations/use-create-conversation";
import { useUserSearch } from "@/hooks/users/use-user-search";

import type { SearchedUser } from "@/types/searched-user";

import { SearchInput } from "../search";
import { SearchResults } from "../search";
import { toast } from "sonner";

type Props = {
  onConversationCreated: () => void;
};

export function DirectConversation({
  onConversationCreated,
}: Props) {
  const [query, setQuery] = useState("");

    const {
    mutate: createConversation,
    isPending,
    } = useCreateConversation();

  const {
    data: users = [],
    isLoading,
  } = useUserSearch(query);

    const handleUserSelect = (
    user: SearchedUser
    ) => {
    createConversation(
        {
        type: "DIRECT",
        participantIds: [user.id],
        },
        {
        onSuccess: () => {
            onConversationCreated();
        },

        onError: (error) => {
            toast.error(error.message);
        },
        }
    );
    };

  return (
    <>
    <div className="space-y-4">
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
    </div>
    </>
  );
}