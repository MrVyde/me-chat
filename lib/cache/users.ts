import { QueryClient } from "@tanstack/react-query";

import { queryKeys } from "@/lib/query";

import { User } from "@/types/user";

import { Conversation } from "@/types/conversation";

import type {
  PresenceState,
} from "@/types/presence";

export function updateUserPresence(
  queryClient: QueryClient,
  userId: string,
  isOnline: boolean,
  lastSeenAt: string | null = null
) {
    // Update the centralized presence cache.
    queryClient.setQueryData<PresenceState>(
    queryKeys.presence,
    (presence = {
        hydrated: false,
        users: {},
    }) => ({
        hydrated: presence.hydrated,
        users: {
        ...presence.users,
        [userId]: {
            isOnline,
            lastSeenAt,
        },
        },
    })
    );

  // Update the current user's cache if it is the user changing presence.
  queryClient.setQueryData<User>(
    queryKeys.auth,
    (currentUser) => {
      if (!currentUser || currentUser.id !== userId) {
        return currentUser;
      }

      return {
        ...currentUser,
        isOnline,
        lastSeenAt,
      };
    }
  );

  // Update users inside the conversation list.
  queryClient.setQueryData<Conversation[]>(
    queryKeys.conversations,
    (conversations = []) => {
      return conversations.map((conversation) => ({
        ...conversation,
        participants: conversation.participants.map(
          (participant) => {
            if (participant.user.id !== userId) {
              return participant;
            }

            return {
              ...participant,
              user: {
                ...participant.user,
                isOnline,
                lastSeenAt,
              },
            };
          }
        ),
      }));
    }
  );

  // Update the individual conversation caches.
  queryClient.setQueriesData<Conversation>(
    {
      queryKey: ["conversation"],
    },
    (conversation) => {
      if (!conversation) {
        return conversation;
      }

      return {
        ...conversation,
        participants:
          conversation.participants.map(
            (participant) => {
              if (participant.user.id !== userId) {
                return participant;
              }

              return {
                ...participant,
                user: {
                  ...participant.user,
                  isOnline,
                  lastSeenAt,
                },
              };
            }
          ),
      };
    }
  );
}

/* Syncs the current online-user presence state into the React Query cache. */
export function syncUserPresence(
  queryClient: QueryClient,
  onlineUserIds: string[]
) {
  const users = Object.fromEntries(
    onlineUserIds.map((userId) => [
      userId,
      {
        isOnline: true,
        lastSeenAt: null,
      },
    ])
  );

  queryClient.setQueryData<PresenceState>(
    queryKeys.presence,
    {
      hydrated: true,
      users,
    }
  );
}