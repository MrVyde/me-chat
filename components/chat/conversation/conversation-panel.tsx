"use client";

import { useMessages } from "@/hooks/messages/use-messages";
import { useConversation } from "@/hooks/conversations/use-conversation";

import { ConversationHeader } from "./conversation-header";
import { MessageList } from "./message-list";
import { MessageSkeleton } from "./message-skeleton";
import { EmptyConversation } from "./empty-conversation";
import { MessageInput } from "./message-input";

type Props = {
  conversationId: string;
};

export function ConversationPanel({
  conversationId,
}: Props) {
  const {
    data: conversation,
    isLoading: loadingConversation,
  } = useConversation(conversationId);

  const {
    data: messages,
    isLoading: loadingMessages,
  } = useMessages(conversationId);

  if (loadingConversation || loadingMessages) {
    return <MessageSkeleton />;
  }

  if (!conversation) {
    return <EmptyConversation />;
  }

    return (
    <div className="flex h-full flex-col">
        <ConversationHeader conversation={conversation} />

        <MessageList messages={messages ?? []} />

        <MessageInput conversationId={conversationId} />
    </div>
    );
}