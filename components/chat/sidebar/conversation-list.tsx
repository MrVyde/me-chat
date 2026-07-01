"use client";

import { useConversations } from "@/hooks/conversations/use-conversations";
import { ConversationItem } from "./conversation-item";
import { ConversationSkeleton } from "./conversation-skeleton";

export function ConversationList() {
  const { data, isLoading } = useConversations();

  if (isLoading) {
    return <ConversationSkeleton />;
  }

  if (!data || data.length === 0) {
    return (
      <div className="flex h-full items-center justify-center text-sm text-muted-foreground">
        No conversations yet
      </div>
    );
  }

  return (
    <div className="flex-1 space-y-1 overflow-y-auto p-2">
      {data.map((conversation) => (
        <ConversationItem
          key={conversation.id}
          conversation={conversation}
        />
      ))}
    </div>
  );
}