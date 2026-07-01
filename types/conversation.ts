export type ConversationType = "DIRECT" | "GROUP";

export interface ConversationParticipant {
  role: "OWNER" | "ADMIN" | "MEMBER";

  user: {
    id: string;
    username: string;

    profile: {
      displayName: string;
      avatarId: string | null;
    };
  };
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