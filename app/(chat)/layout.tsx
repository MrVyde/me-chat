"use client";

import { useInitAuth } from "@/hooks/use-init-auth";
import { useAuthStore } from "@/store/auth-store";
import { useConversationStore } from "@/store/conversation-store";

export default function ChatLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  useInitAuth();

  const { user, loading } = useAuthStore();

  if (loading) {
    return (
      <div className="h-screen flex items-center justify-center">
        Loading...
      </div>
    );
  }

  if (!user) {
    return (
      <div className="h-screen flex items-center justify-center">
        Not authenticated
      </div>
    );
  }

  return (
    <div className="h-screen w-full flex bg-zinc-50 dark:bg-zinc-950">
      {children}
    </div>
  );
}