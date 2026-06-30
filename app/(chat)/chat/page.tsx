"use client";

import { EmptyState } from "@/components/ui/empty-state";

export default function ChatPage() {
  return (
    <EmptyState
      title="No conversation selected"
      description="Select a chat to start messaging"
    />
  );
}