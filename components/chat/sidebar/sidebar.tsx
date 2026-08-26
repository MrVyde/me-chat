"use client";

import { useEffect, useState } from "react";

import { useQueryClient } from "@tanstack/react-query";

import { useMe } from "@/hooks/auth/use-me";
import { useConversations } from "@/hooks/conversations/use-conversations";
import { useConversationSearch } from "@/hooks/conversations/use-conversation-search";

import { socket } from "@/lib/socket";
import { queryKeys } from "@/lib/query";

import {
  hasConversation,
  updateConversationAfterMessage,
} from "@/lib/cache/conversations";

import type { Message } from "@/types/message";

import { NewConversationDialog } from "@/components/chat/new-conversation/new-conversation-dialog";

import {
  ConversationList,
  ConversationSearch,
  ConversationSkeleton,
} from "@/components/chat/conversation";

import {
  SidebarFooter,
  SidebarHeader,
  SidebarTabs,
} from ".";

export function Sidebar() {
  const [open, setOpen] = useState(false);

  const queryClient = useQueryClient();

  const {
    data: conversations = [],
    isLoading,
  } = useConversations();

  const { data: me } = useMe();

  const {
    query,
    setQuery,
    filteredConversations,
  } = useConversationSearch({
    conversations,
    currentUserId: me?.id ?? "",
  });

  useEffect(() => {
    const handleConversationUpdated = (
      message: Message
    ) => {

      const conversationExists = hasConversation(
        queryClient,
        message.conversationId
      );

      if (conversationExists) {
        updateConversationAfterMessage(
          queryClient,
          message.conversationId,
          message
        );

        return;
      }

      // Brand-new conversation, especially DIRECT chats.
      queryClient.invalidateQueries({
        queryKey: queryKeys.conversations,
      });
    };

    socket.on(
      "conversation:updated",
      handleConversationUpdated
    );

    return () => {
      socket.off(
        "conversation:updated",
        handleConversationUpdated
      );
    };
  }, [queryClient]);

  return (
    <aside className="flex h-full w-full flex-col border-r bg-background">
      <SidebarHeader onNewChat={() => setOpen(true)} />

      <SidebarTabs />

      <div className="p-2">
        <ConversationSearch
          value={query}
          onChange={setQuery}
        />
      </div>

      {isLoading ? (
        <ConversationSkeleton />
      ) : (
        <ConversationList
          conversations={filteredConversations}
          isSearching={query.trim().length > 0}
        />
      )}

      <SidebarFooter />

      <NewConversationDialog
        open={open}
        onOpenChange={setOpen}
      />
    </aside>
  );
}