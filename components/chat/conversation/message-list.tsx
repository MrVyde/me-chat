"use client";

import { useEffect, useRef } from "react";
import { MessageItem } from "./message-item";

export function MessageList({
  messages,
}: {
  messages: any[];
}) {
  const bottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages]);

  return (
    <div className="flex-1 overflow-y-auto p-4 space-y-1">
      {messages.map((msg, index) => {
        const prev = messages[index - 1];

        const showMeta =
          !prev ||
          prev.senderId !== msg.senderId;

        return (
          <MessageItem
            key={msg.id}
            message={msg}
            showMeta={showMeta}
          />
        );
      })}

      <div ref={bottomRef} />
    </div>
  );
}