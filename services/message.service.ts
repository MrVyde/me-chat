import { api } from "@/lib/api";
import type { Message } from "@/types/message";
import type { SendMessageDto } from "@/types/message";

class MessageService {
  async getMessages(
    conversationId: string
  ): Promise<Message[]> {
    const { data } = await api.get<Message[]>(
      `/messages/${conversationId}`
    );

    return data;
  }

  async sendMessage(
    data: SendMessageDto
  ): Promise<Message> {
    const { data: response } =
      await api.post<Message>(
        "/messages",
        data
      );

    return response;
  }
}

export const messageService = new MessageService();