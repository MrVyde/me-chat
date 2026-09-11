"use client";

import { useState } from "react";

import { cn } from "@/lib/utils";

import { useMe } from "@/hooks/auth/use-me";
import { useConversations } from "@/hooks/conversations/use-conversations";
import { useConversationSearch } from "@/hooks/conversations/use-conversation-search";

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

type Props = {
  className?: string;
};

export function Sidebar({ className }: Props) {
  const [open, setOpen] = useState(false);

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

  return (
    <aside
      className={cn(
        "flex h-full min-h-0 w-full flex-col border-r bg-background",
        className
      )}
    >
      <SidebarHeader
        onNewChat={() => setOpen(true)}
      />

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