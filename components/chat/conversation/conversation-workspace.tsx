"use client";

import { useState } from "react";

import { ConversationPanel } from "./conversation-panel";
import { ConversationInfoPanel } from "../info/conversation-info-panel";
import { MobileConversationInfo } from "../info/mobile-conversation-info";

type Props = {
  conversationId: string;
};

export function ConversationWorkspace({
  conversationId,
}: Props) {
  const [showInfo, setShowInfo] = useState(false);

  if (showInfo) {
    return (
      <div className="h-full min-h-0 lg:hidden">
        <MobileConversationInfo
          conversationId={conversationId}
          onBack={() => setShowInfo(false)}
        />
      </div>
    );
  }

  return (
    <div className="grid h-full min-h-0 lg:grid-cols-[1fr_320px]">
      <ConversationPanel
        conversationId={conversationId}
        onOpenInfo={() => setShowInfo(true)}
      />

      <aside className="hidden min-h-0 overflow-y-auto border-l bg-background lg:block">
        <ConversationInfoPanel
          conversationId={conversationId}
        />
      </aside>
    </div>
  );
}