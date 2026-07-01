import { ConversationPanel } from "@/components/chat/conversation/conversation-panel";

export default function Page({
  params,
}: {
  params: { conversationId: string };
}) {
  return (
    <ConversationPanel
      conversationId={params.conversationId}
    />
  );
}