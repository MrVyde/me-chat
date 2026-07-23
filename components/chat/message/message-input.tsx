"use client";

import { useState } from "react";
import { useSendMessage } from "@/hooks/messages/use-send-message";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function MessageInput({
  conversationId,
}: {
  conversationId: string;
}) {
  const [text, setText] = useState("");

  const { mutate, isPending } = useSendMessage();

  const sendMessage = () => {
    if (!text.trim()) return;

    mutate({
      conversationId,
      content: text,
    });

    setText("");
  };

  return (
    <div className="border-t p-3 flex gap-2">
      <Input
        value={text}
        placeholder="Type a message..."
        onChange={(e) => setText(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") sendMessage();
        }}
      />

      <Button
        onClick={sendMessage}
        disabled={isPending}
      >
        Send
      </Button>
    </div>
  );
}