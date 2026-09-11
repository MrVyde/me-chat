import type { Conversation } from "@/types/conversation";
import type { User } from "@/types/user";

export function getConversationTitle(
  conversation: Conversation,
  currentUser?: User | null
) {
  if (conversation.type === "DIRECT") {
    const otherUser = conversation.participants.find(
      (participant) =>
        participant.user.id !== currentUser?.id
    )?.user;

    return (
      otherUser?.profile.displayName ??
      otherUser?.username ??
      "Conversation"
    );
  }

  return conversation.name ?? "Conversation";
}