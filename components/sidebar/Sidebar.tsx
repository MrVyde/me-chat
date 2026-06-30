"use client";

import { useConversations } from "@/hooks/use-conversations";
import { Avatar } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";
import { useRouter, useParams } from "next/navigation";

export function Sidebar() {
  const { data, isLoading } = useConversations();

  const router = useRouter();
  const params = useParams();

  const activeId = params.conversationId as string | undefined;

  if (isLoading) {
    return (
      <div className="p-4 space-y-3">
        <div className="h-4 w-24 bg-zinc-200 animate-pulse rounded" />
        <div className="h-12 bg-zinc-200 animate-pulse rounded" />
        <div className="h-12 bg-zinc-200 animate-pulse rounded" />
      </div>
    );
  }

  if (!data || data.length === 0) {
    return (
      <div className="p-4 text-sm text-zinc-500">
        No conversations yet
      </div>
    );
  }

  return (
    <div className="p-3 space-y-2">
      <h2 className="font-semibold text-lg mb-2">
        Chats
      </h2>

      {data.map((conv) => {
        const isActive = conv.id === activeId;

        const lastMessage = conv.messages?.[0];

        const title =
          conv.type === "DIRECT"
            ? conv.participants.find(
                (p) => p.user.username !== "me"
              )?.user.profile?.displayName ??
              conv.participants[0]?.user.username
            : conv.name;

        return (
          <div
            key={conv.id}
            onClick={() => router.push(`/chat/${conv.id}`)}
            className={cn(
              "flex items-center gap-3 p-2 rounded-md cursor-pointer transition",
              "hover:bg-zinc-100 dark:hover:bg-zinc-800",
              isActive &&
                "bg-zinc-100 dark:bg-zinc-800"
            )}
          >
            <Avatar fallback={title?.[0] ?? "C"} />

            <div className="flex flex-col flex-1 min-w-0">
              <div className="text-sm font-medium truncate">
                {title}
              </div>

              <div className="text-xs text-zinc-500 truncate">
                {lastMessage?.content ?? "No messages yet"}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}