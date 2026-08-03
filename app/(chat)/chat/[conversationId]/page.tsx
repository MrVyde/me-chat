import { ConversationWorkspace } from "@/components/chat/conversation/conversation-workspace";

type Props = {
  params: Promise<{
    conversationId: string;
  }>;
};

export default async function Page({
  params,
}: Props) {
  const { conversationId } = await params;

  return (
    <ConversationWorkspace
      conversationId={conversationId}
    />
  );
}