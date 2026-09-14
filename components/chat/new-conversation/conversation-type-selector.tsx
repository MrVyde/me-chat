"use client";

import { MessageCircle, Users } from "lucide-react";

import { Button } from "@/components/ui/button";

import type { ConversationType } from "@/types/conversation";

type Props = {
  onConversationTypeChange: (
    type: ConversationType
  ) => void;
};

export function ConversationTypeSelector({
  onConversationTypeChange,
}: Props) {
  return (
    <div className="space-y-3">
      <Button
        type="button"
        variant="outline"
        className="h-auto w-full justify-start p-4"
        onClick={() =>
          onConversationTypeChange("DIRECT")
        }
      >
        <div className="mr-4 rounded-full bg-primary/10 p-3">
          <MessageCircle className="h-5 w-5" />
        </div>

        <div className="min-w-0 flex-1 text-left">
          <p className="font-medium">
            Direct Message
          </p>

          <p className="text-sm whitespace-normal break-words text-muted-foreground">
            Start a private conversation.
          </p>
        </div>
      </Button>

      <Button
        type="button"
        variant="outline"
        className="h-auto w-full justify-start p-4"
        onClick={() =>
          onConversationTypeChange("GROUP")
        }
      >
        <div className="mr-4 rounded-full bg-primary/10 p-3">
          <Users className="h-5 w-5" />
        </div>

        <div className="min-w-0 flex-1 text-left">
          <p className="font-medium">
            New Group
          </p>

          <p className="text-sm whitespace-normal break-words text-muted-foreground">
            Create a conversation with multiple members.
          </p>
        </div>
      </Button>
    </div>
  );
}