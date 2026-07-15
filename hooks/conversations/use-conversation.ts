"use client";

import { useQuery } from "@tanstack/react-query";
import { conversationService } from "@/services/conversation.service";
import { queryKeys } from "@/lib/query";

export function useConversation(conversationId: string) {
  return useQuery({
    queryKey: queryKeys.conversation(conversationId),
    queryFn: () =>
      conversationService.getConversationById(
        conversationId
      ),
    enabled: !!conversationId,
  });
}