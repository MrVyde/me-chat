"use client";

import type { ConversationParticipant } from "@/types/conversation";

import { UserAvatar } from "@/components/shared/user-avatar";

import { conversationRoleLabels } from "@/lib/constants/conversation";

type Props = {
  participant: ConversationParticipant;
};

export function MemberItem({
  participant,
}: Props) {
    const {
    role,
    user: {
        username,
        profile,
    },
    } = participant;

  return (
    <div className="flex items-center gap-3">
        <UserAvatar
        name={profile.displayName}
        avatarUrl={null}
        size={40}
        />

        <p className="truncate font-medium">
        {profile.displayName}
        </p>

        <p className="truncate text-sm text-muted-foreground">
        @{username}
        </p>

      <span className="text-xs font-medium text-muted-foreground">
        {conversationRoleLabels[role]}
      </span>
    </div>
  );
}