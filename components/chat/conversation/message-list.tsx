"use client";

import { MessageItem } from "./message-item";

export function MessageList({
  messages,
}: {
  messages: any[];
}) {
  return (
    <div className="flex-1 overflow-y-auto p-4 space-y-3">
      {messages.map((msg) => (
        <MessageItem key={msg.id} message={msg} />
      ))}
    </div>
  );
}