"use client";

import { useQuery } from "@tanstack/react-query";

import { queryKeys } from "@/lib/query";

import type {
  PresenceState,
} from "@/types/presence";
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
    const {
    data: presence = {
      hydrated: false,
      users: {},
    },
  } = useQuery<PresenceState>({
    queryKey: queryKeys.presence,
    queryFn: async () => ({
      hydrated: false,
      users: {},
    }),
    staleTime: Infinity,
  });

  const otherParticipant =
    conversation.participants.find(
      (participant) =>
        participant.user.id !== currentUserId
    );

  if (!otherParticipant) {
    return null;
  }

  const { user } = otherParticipant;

  const livePresence =
    presence.users[user.id];

  const isOnline = presence.hydrated
    ? livePresence?.isOnline ?? false
    : user.isOnline;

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
            {isOnline ? "Online" : "Offline"}
          </p>
        </div>
      </div>
    </div>
  );
}