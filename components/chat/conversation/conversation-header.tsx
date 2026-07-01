"use client";

import { Conversation } from "@/types/conversation";

type Props = {
  conversation: Conversation;
};

export function ConversationHeader({
  conversation,
}: Props) {
  return (
    <header className="border-b p-4">
      <h2 className="font-semibold">
        {conversation.type === "GROUP"
          ? conversation.name
          : "Direct Message"}
      </h2>

      <p className="text-xs text-muted-foreground">
        {conversation.participants.length} members
      </p>
    </header>
  );
}