import { Message } from "@/types/message";
import { User } from "@/types/user";

type CreateOptimisticMessageInput = {
  conversationId: string;
  content: string;
  user: User;
};

export function createOptimisticMessage({
  conversationId,
  content,
  user,
}: CreateOptimisticMessageInput): Message {
  return {
    id: `temp-${crypto.randomUUID()}`,

    senderId: user.id,

    conversationId,

    content,

    createdAt: new Date().toISOString(),

    deleted: false,

    sender: {
      id: user.id,
      username: user.username,
      profile: {
        displayName: user.profile.displayName,
        avatarId: user.profile.avatarId,
      },
    },

    media: [],

    reactions: [],

    readReceipts: [],
  };
}