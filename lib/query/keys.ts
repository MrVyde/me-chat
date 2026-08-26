export const queryKeys = {
  auth: ["auth"] as const,

  conversations: ["conversations"] as const,

  conversation: (id: string) =>
    ["conversation", id] as const,

  messages: (conversationId: string) =>
    ["messages", conversationId] as const,

  users: (query: string) =>
    ["users", "search", query] as const,

  presence: ["presence"] as const,
};