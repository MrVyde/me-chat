"use client";

import { useQuery } from "@tanstack/react-query";
import { messageService } from "@/services/message.service";
import { queryKeys, } from "@/lib/query";

export function useMessages(conversationId: string) {
  return useQuery({
    queryKey: queryKeys.messages(conversationId),
    queryFn: () =>
      messageService.getMessages(conversationId),
    enabled: !!conversationId,
  });
}