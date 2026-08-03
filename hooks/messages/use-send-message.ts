"use client";

import {
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";

import { useMe } from "@/hooks/auth/use-me";
import { queryKeys } from "@/lib/query";
import { messageService } from "@/services/message.service";
import {
  appendMessage,
  getMessages,
  replaceMessage,
  restoreMessages,
} from "@/lib/cache/messages";

import {
  getConversations,
  hasConversation,
  restoreConversations,
  updateConversationAfterMessage,
} from "@/lib/cache/conversations";

import type { SendMessageDto } from "@/types/message";

import { createOptimisticMessage } from "@/lib/messages/create-optimistic-message";

export function useSendMessage() {
  const queryClient = useQueryClient();

  const { data: me } = useMe();

  return useMutation({
    mutationFn: messageService.sendMessage,

    onMutate: async (data: SendMessageDto) => {
      if (!me) return;

      await queryClient.cancelQueries({
        queryKey: queryKeys.messages(
          data.conversationId
        ),
      });

      const previousMessages = getMessages(
        queryClient,
        data.conversationId
      );

      const previousConversations =
        getConversations(queryClient);

      const optimisticMessage =
        createOptimisticMessage({
          conversationId: data.conversationId,
          content: data.content,
          user: me,
        });

      appendMessage(
        queryClient,
        data.conversationId,
        optimisticMessage
      );

      const conversationExists =
        hasConversation(
          queryClient,
          data.conversationId
        );

      if (conversationExists) {
        updateConversationAfterMessage(
          queryClient,
          data.conversationId,
          optimisticMessage
        );
      }

      return {
        previousMessages,
        previousConversations,
        optimisticId: optimisticMessage.id,
      };
    },

    onSuccess: (
      message,
      variables,
      context
    ) => {
      if (!context) return;

      replaceMessage(
        queryClient,
        variables.conversationId,
        context.optimisticId,
        message
      );

      const conversationExists =
        hasConversation(
          queryClient,
          variables.conversationId
        );

      if (!conversationExists) {
        queryClient.invalidateQueries({
          queryKey: queryKeys.conversations,
        });

        return;
      }

      updateConversationAfterMessage(
        queryClient,
        variables.conversationId,
        message
      );
    },

    onError: (
      _,
      variables,
      context
    ) => {
      if (!context) return;

      restoreMessages(
        queryClient,
        variables.conversationId,
        context.previousMessages
      );

      restoreConversations(
        queryClient,
        context.previousConversations
      );
    },
  });
}