import { create } from "zustand";

type ConversationStore = {
  activeConversationId: string | null;
  setActiveConversationId: (id: string | null) => void;
};

export const useConversationStore = create<ConversationStore>((set) => ({
  activeConversationId: null,
  setActiveConversationId: (id) =>
    set({ activeConversationId: id }),
}));