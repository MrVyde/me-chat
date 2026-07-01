"use client";

import { Message } from "@/types/message";
import { UserAvatar } from "@/components/shared/user-avatar";
import { MessageItem } from "./message-item";
import { useMe } from "@/hooks/auth/use-me";

type Props = {
  messages: Message[];
};

export function MessageGroup({
  messages,
}: Props) {
  const { data: me } = useMe();

  const first = messages[0];

  const isMine =
    first.senderId === me?.id;

  const senderName = isMine
    ? "You"
    : first.sender.profile.displayName ||
      first.sender.username;

    const time = new Intl.DateTimeFormat(undefined, {
    hour: "numeric",
    minute: "2-digit",
    }).format(new Date(first.createdAt));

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

        <span className="text-xs font-medium">
          {senderName}
        </span>

        <span className="text-xs text-muted-foreground">
          {time}
        </span>
      </div>

      <div className="space-y-1">
        {messages.map((message) => (
          <MessageItem
            key={message.id}
            message={message}
            isMine={isMine}
          />
        ))}
      </div>
    </div>
  );
}