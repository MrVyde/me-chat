"use client";

import { useMemo, useState } from "react";

import type { Conversation } from "@/types/conversation";

import { getConversationSearchText } from "@/lib/conversations";

type Props = {
  conversations: Conversation[];
  currentUserId: string;
};

export function useConversationSearch({
  conversations,
  currentUserId,
}: Props) {
  const [query, setQuery] = useState("");

  const filteredConversations =
    useMemo(() => {
    const normalizedQuery =
    query.trim().toLowerCase();

        if (!normalizedQuery) {
        return conversations;
        }

        return conversations.filter(
        (conversation) =>
            getConversationSearchText(
            conversation,
            currentUserId
            ).includes(normalizedQuery)
        );
    }, [
      conversations,
      currentUserId,
      query,
    ]);

  return {
    query,
    setQuery,
    filteredConversations,
  };
}