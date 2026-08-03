"use client";

import { useMe } from "@/hooks/auth/use-me";
import { useConversation } from "@/hooks/conversations/use-conversation";

import { DirectInfo } from "./direct-info";
import { EmptyInfo } from "./empty-info";
import { GroupInfo } from "./group-info";
import { InfoSkeleton } from "./info-skeleton";

type Props = {
  conversationId: string;
};

export function ConversationInfoPanel({
  conversationId,
}: Props) {
  const { data: me } = useMe();

  const {
    data: conversation,
    isLoading,
  } = useConversation(conversationId);

    if (isLoading) {
    return <InfoSkeleton />;
    }

  if (!conversation || !me) {
    return <EmptyInfo />;
  }

  if (conversation.type === "DIRECT") {
    return (
      <DirectInfo
        conversation={conversation}
        currentUserId={me.id}
      />
    );
  }

  return (
    <GroupInfo
      conversation={conversation}
    />
  );
}