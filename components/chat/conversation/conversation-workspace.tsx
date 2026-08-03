"use client";

import { ConversationPanel } from "./conversation-panel";
import { ConversationInfoPanel } from "../info/conversation-info-panel";

type Props = {
  conversationId: string;
};

export function ConversationWorkspace({
  conversationId,
}: Props) {
  return (
    <div className="grid h-full lg:grid-cols-[1fr_320px]">
      <ConversationPanel
        conversationId={conversationId}
      />

      <aside className="hidden border-l bg-background lg:block">
        <ConversationInfoPanel
          conversationId={conversationId}
        />
      </aside>
    </div>
  );
}
