export interface MessageSender {
  id: string;
  username: string;
  profile: {
    displayName: string;
    avatarId: string | null;
  };
}

export interface MessageMedia {
  id: string;
  media: {
    id: string;
    url: string;
    type: string;
  };
}

export interface MessageReaction {
  id: string;
  emoji: string;
  userId: string;
}

export interface MessageReadReceipt {
  id: string;
  userId: string;
  readAt: string;
}

export interface Message {
  id: string;

  senderId: string;
  conversationId: string;

  content: string | null;

  createdAt: string;

  deleted: boolean;

  sender: MessageSender;

  media: MessageMedia[];

  reactions: MessageReaction[];

  readReceipts: MessageReadReceipt[];
}

export interface SendMessageDto {
  conversationId: string;
  content: string;
}