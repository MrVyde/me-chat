"use client";

import { useState } from "react";

import { NewConversationDialog } from "@/components/chat/new-conversation/new-conversation-dialog";

import {
  ConversationList,
} from "@/components/chat/conversation";

import {
  SidebarFooter,
  SidebarHeader,
  SidebarTabs,
} from ".";

export function Sidebar() {
  const [open, setOpen] = useState(false);

  return (
    <aside className="flex h-full w-full flex-col border-r bg-background">
      <SidebarHeader
        onNewChat={() => setOpen(true)}
      />

      <SidebarTabs />

      <ConversationList />

      <SidebarFooter />

      <NewConversationDialog
        open={open}
        onOpenChange={setOpen}
      />
    </aside>
  );
}