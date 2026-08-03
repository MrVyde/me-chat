"use client";

import type { Conversation } from "@/types/conversation";

import { EmptyState } from "@/components/ui/empty-state";

import { ConversationItem } from "./conversation-item";

type Props = {
  conversations: Conversation[];
  isSearching: boolean;
};

export function ConversationList({
  conversations,
  isSearching,
}: Props) {
  if (conversations.length === 0) {
    return (
      <EmptyState
        title={
          isSearching
            ? "No conversations found"
            : "No conversations yet"
        }
        description={
          isSearching
            ? "Try searching for something else."
            : "Start a new conversation to begin chatting."
        }
      />
    );
  }

  return (
    <div className="flex-1 space-y-1 overflow-y-auto p-2">
      {conversations.map(
        (conversation) => (
          <ConversationItem
            key={conversation.id}
            conversation={conversation}
          />
        )
      )}
    </div>
  );
}