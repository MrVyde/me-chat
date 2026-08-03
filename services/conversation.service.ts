import { api,} from "@/lib/api";
import type {
  Conversation,
  CreateConversationData,
} from "@/types/conversation";


class ConversationService {
  async getConversations(): Promise<Conversation[]> {
    const res = await api.get<Conversation[]>("/conversations");
    return res.data;
  }

  async getConversationById(
    id: string
  ): Promise<Conversation> {
    const res = await api.get<Conversation>(
      `/conversations/${id}`
    );

    return res.data;
  }

  async createConversation(
    data: CreateConversationData
  ): Promise<Conversation> {
    const { data: conversation } =
      await api.post<Conversation>(
        "/conversations",
        data
      );

    return conversation;
  }
}

export const conversationService =
  new ConversationService();