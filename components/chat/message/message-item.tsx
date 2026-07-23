"use client";

import { cn } from "@/lib/utils";
import { Message } from "@/types/message";

type Props = {
  message: Message;
  isMine: boolean;
  isFirst?: boolean;
  isLast?: boolean;
};

export function MessageItem({
  message,
  isMine,
  isFirst = false,
  isLast = false,
}: Props) {
  return (
    <div
      className={cn(
        "flex",
        isMine ? "justify-end" : "justify-start"
      )}
    >
      <div
        className={cn(
          "max-w-[75%] lg:max-w-[65%] px-4 py-2.5 text-sm leading-relaxed break-words transition-colors duration-200",

          isMine
            ? "bg-primary text-primary-foreground"
            : "bg-muted",

          // first bubble
          isFirst && "rounded-t-3xl",

          // last bubble
          isLast && "rounded-b-3xl",

          // single message
          isFirst && isLast && "rounded-3xl",

          // middle bubbles
          !isFirst && !isLast && "rounded-none"
        )}
      >
        {message.deleted ? (
          <span className="italic text-muted-foreground">
            This message was deleted
          </span>
        ) : (
          message.content
        )}
      </div>
    </div>
  );
}