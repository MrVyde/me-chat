"use client";

import { ConversationInfoPanel } from "./conversation-info-panel";

type Props = {
  conversationId: string;
  onBack: () => void;
};

export function MobileConversationInfo({
  conversationId,
  onBack,
}: Props) {
  return (
    <div className="flex h-full min-h-0 flex-col">
      <header className="flex h-14 shrink-0 items-center gap-3 border-b px-4">
        <button
          type="button"
          onClick={onBack}
          className="rounded-md p-1 hover:bg-muted"
          aria-label="Back to conversation"
        >
          ←
        </button>

        <h1 className="font-semibold">
          Conversation info
        </h1>
      </header>

      <div className="min-h-0 flex-1 overflow-y-auto">
        <ConversationInfoPanel
          conversationId={conversationId}
        />
      </div>
    </div>
  );
}

export default MobileConversationInfo;