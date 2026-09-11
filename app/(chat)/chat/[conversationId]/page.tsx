import { ConversationWorkspace } from "@/components/chat/conversation/conversation-workspace";
import { MobileConversation } from "@/components/chat/conversation/mobile-conversation";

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
    <>
      <div className="hidden md:block h-full">
        <ConversationWorkspace
          conversationId={conversationId}
        />
      </div>

      <div className="block md:hidden h-full">
        <MobileConversation
          conversationId={conversationId}
        />
      </div>
    </>
  );
}