import { api } from "@/lib/api";
import type { Conversation } from "@/types/conversation";

export const conversationService = {
  async getConversations(): Promise<Conversation[]> {
    const res = await api.get("/conversations");
    return res.data;
  },

  async getConversationById(id: string) {
    const res = await api.get(`/conversations/${id}`);
    return res.data;
  },
};