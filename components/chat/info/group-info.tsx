"use client";

import type { Conversation } from "@/types/conversation";

import { InfoHeader } from "./components/info-header";
import { MemberItem } from "./components/member-item";

type Props = {
  conversation: Conversation;
};

export function GroupInfo({
  conversation,
}: Props) {
  return (
    <div className="space-y-8 p-6">
      <InfoHeader
        title={conversation.name ?? "Group"}
        subtitle={`${conversation.participants.length} ${
          conversation.participants.length === 1
            ? "member"
            : "members"
        }`}
        avatarUrl={null}
      />

      <div className="space-y-5">
        <div>
          <h3 className="text-sm font-medium">
            Description
          </h3>

          <p className="mt-1 text-sm text-muted-foreground">
            {conversation.description ??
              "No description available."}
          </p>
        </div>

        <div>
          <h3 className="mb-3 text-sm font-medium">
            Members
          </h3>

          <div className="space-y-3">
            {conversation.participants.map(
              (participant) => (
                <MemberItem
                  key={participant.user.id}
                  participant={participant}
                />
              )
            )}
          </div>
        </div>
      </div>
    </div>
  );
}