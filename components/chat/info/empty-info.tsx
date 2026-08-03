"use client";

import { MessageCircle } from "lucide-react";

export function EmptyInfo() {
  return (
    <div
      className="
        flex
        h-full
        flex-col
        items-center
        justify-center
        px-6
        text-center
      "
    >
      <div
        className="
          mb-4
          flex
          h-14
          w-14
          items-center
          justify-center
          rounded-full
          bg-muted
        "
      >
        <MessageCircle
          className="
            h-7
            w-7
            text-muted-foreground
          "
        />
      </div>

      <h2 className="text-lg font-semibold">
        No conversation selected
      </h2>

      <p
        className="
          mt-2
          max-w-xs
          text-sm
          text-muted-foreground
        "
      >
        Select a conversation to view its
        details and members.
      </p>
    </div>
  );
}