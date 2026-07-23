"use client";

import { useEffect, useRef } from "react";

import { Message } from "@/types/message";
import { groupMessages } from "@/lib/chat/group-messages";

import { MessageGroup } from "../conversation/message-group";

export function MessageList({
  messages,
}: {
  messages: Message[];
}) {
  const bottomRef = useRef<HTMLDivElement | null>(null);

  const groupedMessages = groupMessages(messages);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages]);

  return (
    <div className="flex-1 overflow-y-auto p-4 space-y-1">
      {groupedMessages.map((group) => (
        <MessageGroup
          key={group[0].id}
          messages={group}
        />
      ))}

      <div ref={bottomRef} />
    </div>
  );
}