"use client";

import { cn } from "@/lib/utils";
import { useRouter, usePathname } from "next/navigation";
import { Conversation } from "@/types/conversation";
import { useMe } from "@/hooks/auth/use-me";
import { Avatar } from "@/components/ui/avatar";

type Props = {
  conversation: Conversation;
};

export function ConversationItem({ conversation }: Props) {
  const router = useRouter();
  const pathname = usePathname();

  const { data: me } = useMe();

  const isActive =
    pathname === `/chat/${conversation.id}`;

  const handleClick = () => {
    router.push(`/chat/${conversation.id}`);
  };

  const otherUser =
    conversation.type === "DIRECT"
      ? conversation.participants.find(
          (p) => p.user.id !== me?.id
        )?.user
      : null;

  const title =
    conversation.type === "DIRECT"
      ? otherUser?.profile.displayName ||
        otherUser?.username
      : conversation.name;

  const lastMessage =
    conversation.messages?.[0];

  return (
    <div
      onClick={handleClick}
      className={cn(
        "flex cursor-pointer items-center gap-3 rounded-md p-2 transition hover:bg-muted",
        isActive && "bg-muted"
      )}
    >
      <Avatar
        fallback={
          title?.charAt(0).toUpperCase() ?? "C"
        }
      />

      <div className="flex min-w-0 flex-col">
        <p className="truncate text-sm font-medium">
          {title}
        </p>

        <p className="truncate text-xs text-muted-foreground">
          {lastMessage?.content ??
            "No messages yet"}
        </p>
      </div>
    </div>
  );
}