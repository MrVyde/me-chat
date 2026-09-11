"use client";

import { useState } from "react";

import { ConversationPanel } from "./conversation-panel";
import { MobileConversationInfo } from "../info/mobile-conversation-info";

type Props = {
  conversationId: string;
};

export function MobileConversation({
  conversationId,
}: Props) {
  const [showInfo, setShowInfo] = useState(false);

  if (showInfo) {
    return (
      <div className="h-full min-h-0">
        <MobileConversationInfo
          conversationId={conversationId}
          onBack={() => setShowInfo(false)}
        />
      </div>
    );
  }

  return (
    <ConversationPanel
      conversationId={conversationId}
      onOpenInfo={() => setShowInfo(true)}
    />
  );
}

export default MobileConversation;