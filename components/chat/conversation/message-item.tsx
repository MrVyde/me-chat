"use client";

import { cn } from "@/lib/utils";
import { useMe } from "@/hooks/auth/use-me";

export function MessageItem({
  message,
}: {
  message: any;
}) {
  const { data: me } = useMe();

  const isMine =
    message.senderId === me?.id;

  return (
    <div
      className={cn(
        "flex",
        isMine ? "justify-end" : "justify-start"
      )}
    >
      <div
        className={cn(
          "max-w-[70%] rounded-lg px-3 py-2 text-sm",
          isMine
            ? "bg-primary text-primary-foreground"
            : "bg-muted"
        )}
      >
        <p>{message.content}</p>
      </div>
    </div>
  );
}