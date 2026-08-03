"use client";

import { useConversation } from "@/hooks/conversations/use-conversation";
import { useMe } from "@/hooks/auth/use-me";
import { useMessages } from "@/hooks/messages/use-messages";

import { ConversationHeader } from "./conversation-header";
import { EmptyConversation } from "./empty-conversation";
import { MessageInput } from "../message/message-input";
import { MessageList } from "../message/message-list";
import { MessageSkeleton } from "../message/message-skeleton";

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

  const {
    data: me,
    isLoading: loadingMe,
  } = useMe();

  if (
    loadingConversation ||
    loadingMessages ||
    loadingMe
  ) {
    return <MessageSkeleton />;
  }

  if (!conversation) {
    return <EmptyConversation />;
  }

  return (
    <div className="flex h-full flex-col">
      {me && (
        <ConversationHeader
          conversation={conversation}
          me={me}
        />
      )}

      <MessageList messages={messages ?? []} />

      <MessageInput conversationId={conversationId} />
    </div>
  );
}