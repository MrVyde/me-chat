"use client";

import { useRouter } from "next/navigation";
import {
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";

import { conversationService } from "@/services/conversation.service";

import { queryKeys } from "@/lib/query";
import {
  getConversations,
  setConversations,
} from "@/lib/cache/conversations";

export function useCreateConversation() {
  const router = useRouter();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn:
      conversationService.createConversation,

    onSuccess: (conversation) => {
      queryClient.setQueryData(
        queryKeys.conversation(
          conversation.id
        ),
        conversation
      );

      if (conversation.type === "GROUP") {
        const conversations =
          getConversations(queryClient);

        setConversations(queryClient, [
          conversation,
          ...conversations.filter(
            (item) =>
              item.id !== conversation.id
          ),
        ]);
      }

      router.push(
        `/chat/${conversation.id}`
      );
    },
  });
}