"use client";

import { useQuery } from "@tanstack/react-query";

import { conversationService } from "@/services/conversation.service";
import { queryKeys } from "@/lib/query-keys";

export function useConversations() {
  return useQuery({
    queryKey: queryKeys.conversations,

    queryFn: () =>
      conversationService.getConversations(),
  });
}