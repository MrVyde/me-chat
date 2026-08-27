"use client";

import { useEffect } from "react";

import { useConversation } from "@/hooks/conversations/use-conversation";
import { useMe } from "@/hooks/auth/use-me";
import { useMessages } from "@/hooks/messages/use-messages";
import { socket } from "@/lib/socket";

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

  // Join the current conversation room
  useEffect(() => {
    const joinConversation = () => {
      socket.emit("conversation:join", conversationId);
    };

    if (socket.connected) {
      joinConversation();
    } else {
      socket.on("connect", joinConversation);
    }

    return () => {
      socket.off("connect", joinConversation);

      if (socket.connected) {
        socket.emit("conversation:leave", conversationId);
      }
    };
  }, [conversationId]);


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
    <div className="flex h-full min-h-0 flex-col">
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