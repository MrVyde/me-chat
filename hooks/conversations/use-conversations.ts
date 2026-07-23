"use client";

import { useQuery } from "@tanstack/react-query";
import { conversationService } from "@/services/conversation.service";
import { queryKeys, } from "@/lib/query";
import type { Conversation } from "@/types/conversation";

export function useConversations() {
  return useQuery<Conversation[]>({
    queryKey: queryKeys.conversations,
    queryFn: conversationService.getConversations,
  });
}