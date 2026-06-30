"use client";

import { useConversationStore } from "@/store/conversation-store";
import { EmptyState } from "@/components/ui/empty-state";

export default function ChatPage() {
  const activeConversationId = useConversationStore(
    (s) => s.activeConversationId
  );

  return (
    <div className="flex h-full w-full overflow-hidden">

      {/* LEFT PANEL - SIDEBAR */}
      <div className="w-[320px] border-r border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900">
        <SidebarMock />
      </div>

      {/* CENTER PANEL - CONVERSATION */}
      <div className="flex-1 flex flex-col">
        {activeConversationId ? (
          <ConversationMock />
        ) : (
          <EmptyState
            title="No conversation selected"
            description="Select a chat to start messaging"
          />
        )}
      </div>

      {/* RIGHT PANEL - PROFILE */}
      <div className="hidden lg:flex w-[320px] border-l border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900">
        <ProfileMock />
      </div>
    </div>
  );
}