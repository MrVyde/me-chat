"use client";

import { useRouter } from "next/navigation";
import {
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";

import { conversationService } from "@/services/conversation.service";
import { queryKeys } from "@/lib/query";
import type { CreateConversationData } from "@/types/conversation";

export function useCreateConversation() {
  const router = useRouter();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateConversationData) =>
      conversationService.createConversation(data),

    onSuccess: (conversation) => {
      // Refresh sidebar conversations
      queryClient.invalidateQueries({
        queryKey: queryKeys.conversations,
      });

      // Cache the newly opened conversation
      queryClient.setQueryData(
        queryKeys.conversation(conversation.id),
        conversation
      );

      // Navigate to the conversation
      router.push(`/chat/${conversation.id}`);
    },
  });
}