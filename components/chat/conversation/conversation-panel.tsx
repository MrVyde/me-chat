"use client";

import { useEffect } from "react";
import { useQueryClient } from "@tanstack/react-query";

import { useConversation } from "@/hooks/conversations/use-conversation";
import { useMe } from "@/hooks/auth/use-me";
import { useMessages } from "@/hooks/messages/use-messages";
import { socket } from "@/lib/socket";
import { queryKeys } from "@/lib/query";

import { ConversationHeader } from "./conversation-header";
import { EmptyConversation } from "./empty-conversation";
import { MessageInput } from "../message/message-input";
import { MessageList } from "../message/message-list";
import { MessageSkeleton } from "../message/message-skeleton";

import type { Message } from "@/types/message";

type Props = {
  conversationId: string;
};

export function ConversationPanel({
  conversationId,
}: Props) {
  const queryClient = useQueryClient();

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

  // Listen for new messages
  useEffect(() => {
    const handleNewMessage = (message: Message) => {
      if (message.conversationId !== conversationId) {
        return;
      }

      queryClient.setQueryData<Message[]>(
        queryKeys.messages(conversationId),
        (currentMessages = []) => {
          const alreadyExists = currentMessages.some(
            (item) => item.id === message.id
          );

          if (alreadyExists) {
            return currentMessages;
          }

          return [...currentMessages, message];
        }
      );
    };

    socket.on("message:new", handleNewMessage);

    return () => {
      socket.off("message:new", handleNewMessage);
    };
  }, [conversationId, queryClient]);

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