import { QueryClient } from "@tanstack/react-query";

import { queryKeys } from "@/lib/query";
import { Message } from "@/types/message";

export function getMessages(
  queryClient: QueryClient,
  conversationId: string
) {
  return (
    queryClient.getQueryData<Message[]>(
      queryKeys.messages(conversationId)
    ) ?? []
  );
}

export function setMessages(
  queryClient: QueryClient,
  conversationId: string,
  messages: Message[]
) {
  queryClient.setQueryData(
    queryKeys.messages(conversationId),
    messages
  );
}

export function appendMessage(
  queryClient: QueryClient,
  conversationId: string,
  message: Message
) {
  const messages = getMessages(
    queryClient,
    conversationId
  );

  setMessages(
    queryClient,
    conversationId,
    [...messages, message]
  );
}

export function replaceMessage(
  queryClient: QueryClient,
  conversationId: string,
  optimisticId: string,
  message: Message
) {
  const messages = getMessages(
    queryClient,
    conversationId
  );

  setMessages(
    queryClient,
    conversationId,
    messages.map((m) =>
      m.id === optimisticId ? message : m
    )
  );
}

export function restoreMessages(
  queryClient: QueryClient,
  conversationId: string,
  messages: Message[]
) {
  setMessages(
    queryClient,
    conversationId,
    messages
  );
}