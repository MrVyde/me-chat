import { User } from "@/types/user";

export type ConversationType =
  | "DIRECT"
  | "GROUP";

export type CreateConversationData = {
  type: ConversationType;

  participantIds: string[];

  name?: string;

  description?: string;
};

export type ConversationRole =
  | "OWNER"
  | "ADMIN"
  | "MEMBER";

export interface ConversationParticipant {
  role: ConversationRole;

  user: User;
}

export interface ConversationMessagePreview {
  id: string;

  content: string | null;

  createdAt: string;

  sender: {
    id: string;
    username: string;

    profile: {
      displayName: string;
      avatarId: string | null;
    };
  };
}

export interface Conversation {
  id: string;

  type: ConversationType;

  name: string | null;

  description: string | null;

  createdAt: string;

  participants: ConversationParticipant[];

  messages: ConversationMessagePreview[];
}