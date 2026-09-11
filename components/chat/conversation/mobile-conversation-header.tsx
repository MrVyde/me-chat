"use client";

import type { Conversation } from "@/types/conversation";
import type { User } from "@/types/user";

import { ArrowLeft } from "lucide-react";
import { useRouter } from "next/navigation";

import { UserAvatar } from "@/components/shared/user-avatar";

import {
getAvatarUrl,
getDisplayName,
} from "@/lib/user-utils";

type Props = {
conversation: Conversation;
me: User;
onOpenInfo?: () => void;
};

export function MobileConversationHeader({
conversation,
me,
onOpenInfo,
}: Props) {
const router = useRouter();

const otherUser =
conversation.type === "DIRECT"
? conversation.participants.find(
(participant) =>
participant.user.id !== me.id
)?.user
: null;

const title =
conversation.type === "DIRECT"
? otherUser
? getDisplayName(otherUser)
: undefined
: conversation.name ?? undefined;

const avatarUrl =
conversation.type === "DIRECT" && otherUser
? getAvatarUrl(otherUser)
: null;

return ( 
<header
   onClick={onOpenInfo}
   className="flex cursor-pointer items-center gap-3 border-b p-4 lg:hidden"
 >
    <button
        type="button"
        onClick={(event) => {
        event.stopPropagation();
        router.push("/chat");
        }}
        className="hidden rounded-md p-1 hover:bg-muted max-md:block"
        aria-label="Back to conversations"
        > 
        <ArrowLeft className="h-5 w-5" /> 
    </button>

  <UserAvatar
    name={title}
    avatarUrl={avatarUrl}
    size={40}
  />

  <div className="min-w-0">
    <h2 className="truncate font-semibold">
      {title}
    </h2>

    <p className="text-xs text-muted-foreground">
      {conversation.type === "DIRECT"
        ? "Direct message"
        : `${conversation.participants.length} members`}
    </p>
  </div>
</header>

);
}

export default MobileConversationHeader;
