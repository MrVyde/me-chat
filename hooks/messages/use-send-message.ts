"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "@/lib/api";
import { queryKeys } from "@/lib/query-keys";

type SendMessageInput = {
  conversationId: string;
  content: string;
};

export function useSendMessage() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: SendMessageInput) => {
      const res = await api.post("/messages", data);
      return res.data;
    },

    onSuccess: (_, variables) => {
      // refresh messages
      queryClient.invalidateQueries({
        queryKey: queryKeys.messages(
          variables.conversationId
        ),
      });

      // also refresh conversation list (last message update)
      queryClient.invalidateQueries({
        queryKey: queryKeys.conversations,
      });
    },
  });
}