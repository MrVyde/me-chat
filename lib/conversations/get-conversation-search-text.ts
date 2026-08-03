import type { Conversation } from "@/types/conversation";

export function getConversationSearchText(
  conversation: Conversation,
  currentUserId: string
) {
  const otherParticipant =
    conversation.participants.find(
      ({ user }) => user.id !== currentUserId
    );

  const values =
    conversation.type === "GROUP"
      ? [
          conversation.name,
          conversation.description,
          conversation.messages[0]?.content,
        ]
      : [
          otherParticipant?.user.profile
            .displayName,
          otherParticipant?.user.username,
          conversation.messages[0]?.content,
        ];

  return values
    .filter(
      (
        value
      ): value is string =>
        typeof value === "string" &&
        value.trim().length > 0
    )
    .join(" ")
    .toLowerCase();
}