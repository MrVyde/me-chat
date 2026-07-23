"use client";

import { Message } from "@/types/message";
import { UserAvatar } from "@/components/shared/user-avatar";
import { MessageItem } from "./message-item";
import { useCurrentUser } from "@/hooks/auth/use-current-user";

type Props = {
  messages: Message[];
};

export function MessageGroup({
  messages,
}: Props) {
  const { user: me } = useCurrentUser();

  const first = messages[0];
  const last = messages[messages.length - 1];

  const isMine = first.senderId === me?.id;

  const senderName =
    first.sender.profile.displayName ||
    first.sender.username;

  const time = new Intl.DateTimeFormat(undefined, {
    hour: "numeric",
    minute: "2-digit",
  }).format(new Date(last.createdAt));

  return (
    <div className="space-y-2">
      <div
        className={`flex items-center gap-2 ${
          isMine
            ? "justify-end"
            : "justify-start"
        }`}
      >
        {!isMine && (
          <UserAvatar
            name={senderName}
            avatarUrl={null}
            size={28}
          />
        )}

        {!isMine && (
          <span className="text-xs font-medium">
            {senderName}
          </span>
        )}

        <span className="text-xs text-muted-foreground">
          {time}
        </span>
      </div>

      <div className="space-y-0.5">
        {messages.map((message, index) => (
          <MessageItem
            key={message.id}
            message={message}
            isMine={isMine}
            isFirst={index === 0}
            isLast={index === messages.length - 1}
          />
        ))}
      </div>
    </div>
  );
}