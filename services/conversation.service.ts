import { api,} from "@/lib/api";
import type { Conversation } from "@/types/conversation";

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
}

export const conversationService =
  new ConversationService();