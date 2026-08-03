import { QueryClient } from "@tanstack/react-query";

import { queryKeys } from "@/lib/query";
import { Conversation } from "@/types/conversation";
import { Message } from "@/types/message";

export function getConversations(
  queryClient: QueryClient
) {
  return (
    queryClient.getQueryData<Conversation[]>(
      queryKeys.conversations
    ) ?? []
  );
}

export function hasConversation(
  queryClient: QueryClient,
  conversationId: string
) {
  return getConversations(queryClient).some(
    (conversation) =>
      conversation.id === conversationId
  );
}

export function setConversations(
  queryClient: QueryClient,
  conversations: Conversation[]
) {
  queryClient.setQueryData(
    queryKeys.conversations,
    conversations
  );
}

export function restoreConversations(
  queryClient: QueryClient,
  conversations: Conversation[]
) {
  setConversations(
    queryClient,
    conversations
  );
}


export function updateConversationPreview(
  queryClient: QueryClient,
  conversationId: string,
  message: Message
) {
  const conversations =
    getConversations(queryClient);

  const updated = conversations.map((conversation) => {
    if (conversation.id !== conversationId) {
      return conversation;
    }

    return {
      ...conversation,
      messages: [
        {
          id: message.id,
          content: message.content,
          createdAt: message.createdAt,
          sender: message.sender,
        },
      ],
    };
  });

  setConversations(queryClient, updated);
}

export function moveConversationToTop(
  queryClient: QueryClient,
  conversationId: string
) {
  const conversations =
    getConversations(queryClient);

  const conversation = conversations.find(
    (c) => c.id === conversationId
  );

  if (!conversation) return;

  const reordered = [
    conversation,
    ...conversations.filter(
      (c) => c.id !== conversationId
    ),
  ];

  setConversations(queryClient, reordered);
}

export function updateConversationAfterMessage(
  queryClient: QueryClient,
  conversationId: string,
  message: Message
) {
  updateConversationPreview(
    queryClient,
    conversationId,
    message
  );

  moveConversationToTop(
    queryClient,
    conversationId
  );
}
