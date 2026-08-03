"use client";

import type { Conversation } from "@/types/conversation";
import type { User } from "@/types/user";

import { UserAvatar } from "@/components/shared/user-avatar";
import {
  getAvatarUrl,
  getDisplayName,
} from "@/lib/user-utils";

type Props = {
  conversation: Conversation;
  me: User;
};

export function ConversationHeader({
  conversation,
  me,
}: Props) {
  const otherUser =
    conversation.type === "DIRECT"
      ? conversation.participants.find(
          (participant) => participant.user.id !== me.id
        )?.user
      : null;

  const title =
    conversation.type === "DIRECT"
      ? otherUser
        ? getDisplayName(otherUser)
        : undefined
      : conversation.name ?? undefined;

  const avatarUrl =
    conversation.type === "DIRECT" && otherUser
      ? getAvatarUrl(otherUser)
      : null;

  return (
    <header className="flex items-center gap-3 border-b p-4">
      <UserAvatar
        name={title}
        avatarUrl={avatarUrl}
        size={40}
      />

      <div>
        <h2 className="font-semibold">{title}</h2>

        <p className="text-xs text-muted-foreground">
          {conversation.type === "DIRECT"
            ? "Direct message"
            : `${conversation.participants.length} members`}
        </p>
      </div>
    </header>
  );
}