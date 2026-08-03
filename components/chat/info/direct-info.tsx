"use client";

import type { Conversation } from "@/types/conversation";

import { InfoHeader } from "./components/info-header";

type Props = {
  conversation: Conversation;
  currentUserId: string;
};

export function DirectInfo({
  conversation,
  currentUserId,
}: Props) {
  const otherParticipant =
    conversation.participants.find(
      (participant) =>
        participant.user.id !== currentUserId
    );

  if (!otherParticipant) {
    return null;
  }

  const { user } = otherParticipant;

  return (
    <div className="space-y-8 p-6">
      <InfoHeader
        title={user.profile.displayName}
        subtitle={`@${user.username}`}
        avatarUrl={null}
      />

      <div className="space-y-5">
        <div>
          <h3 className="text-sm font-medium">
            Bio
          </h3>

          <p className="mt-1 text-sm text-muted-foreground">
            {user.profile.bio ??
              "No bio available."}
          </p>
        </div>

        <div>
          <h3 className="text-sm font-medium">
            Status
          </h3>

          <p className="mt-1 text-sm text-muted-foreground">
            Offline
          </p>
        </div>
      </div>
    </div>
  );
}