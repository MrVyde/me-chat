"use client";

import { cn } from "@/lib/utils";
import { ROUTES } from "@/lib/constants/routes";
import { useRouter, usePathname } from "next/navigation";
import { Conversation } from "@/types/conversation";
import { useCurrentUser } from "@/hooks/auth/use-current-user";
import {
  Avatar,
  AvatarFallback,
} from "@/components/ui/avatar";

type Props = {
  conversation: Conversation;
};

export function ConversationItem({ conversation }: Props) {
  const router = useRouter();
  const pathname = usePathname();

  const { user } = useCurrentUser();

  const conversationRoute = `${ROUTES.CHAT}/${conversation.id}`;

  const isActive = pathname === conversationRoute;

  const handleClick = () => {
    router.push(conversationRoute);
  };

  const otherUser =
    conversation.type === "DIRECT"
      ? conversation.participants.find(
          (participant) => participant.user.id !== user?.id
        )?.user
      : null;

  const title =
    conversation.type === "DIRECT"
      ? otherUser?.profile.displayName ??
        otherUser?.username
      : conversation.name;

  const lastMessage = conversation.messages?.[0];

  const time = lastMessage
    ? new Intl.DateTimeFormat(undefined, {
        hour: "numeric",
        minute: "2-digit",
      }).format(new Date(lastMessage.createdAt))
    : null;

  let preview = "No messages yet";

  if (lastMessage) {
    const isMine = lastMessage.sender.id === user?.id;

    if (conversation.type === "DIRECT") {
      preview = lastMessage.content ?? "";
    } else {
      const sender = isMine
        ? "You"
        : lastMessage.sender.profile.displayName ||
          lastMessage.sender.username;

      preview = `${sender}: ${lastMessage.content ?? ""}`;
    }
  }

  return (
    <div
      onClick={handleClick}
      className={cn(
        "flex cursor-pointer items-center gap-3 rounded-md p-2 transition hover:bg-muted",
        isActive && "bg-muted"
      )}
    >
      <Avatar>
        <AvatarFallback>
          {title?.charAt(0).toUpperCase() ?? "C"}
        </AvatarFallback>
      </Avatar>

      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex items-center justify-between gap-2">
          <p className="truncate text-sm font-medium">
            {title}
          </p>

          {time && (
            <span className="shrink-0 text-xs text-muted-foreground">
              {time}
            </span>
          )}
        </div>

        <p className="truncate text-xs text-muted-foreground">
          {preview}
        </p>
      </div>
    </div>
  );
}