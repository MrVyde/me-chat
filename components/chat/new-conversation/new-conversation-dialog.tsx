"use client";

import { useState } from "react";
import { ArrowLeft } from "lucide-react";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

import type { ConversationType } from "@/types/conversation";
import type { SearchedUser } from "@/types/searched-user";

import {
  GROUP_CREATION_STEPS,
  type GroupCreationStep,
} from "@/lib/constants/conversation";

import { useCreateConversation } from "@/hooks/conversations/use-create-conversation";

import { ConversationTypeSelector } from "./conversation-type-selector";
import { DirectConversation } from "./direct/direct-conversation";
import { GroupMemberSelection } from "./group/group-member-selection";
import { GroupDetailsForm } from "./group/group-details-form";
import { toast } from "sonner";

type Props = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

type GroupCreationData = {
  members: SearchedUser[];
  name: string;
  description: string;
};

export function NewConversationDialog({
  open,
  onOpenChange,
}: Props) {
  const [
    conversationType,
    setConversationType,
  ] = useState<ConversationType | null>(
    null
  );

  const [
    groupCreationStep,
    setGroupCreationStep,
  ] = useState<GroupCreationStep>(
    GROUP_CREATION_STEPS.MEMBERS
  );

  const [groupData, setGroupData] =
    useState<GroupCreationData>({
      members: [],
      name: "",
      description: "",
    });

  const {
    mutate: createConversation,
    isPending,
  } = useCreateConversation();

  const resetState = () => {
      setConversationType(null);

      setGroupCreationStep(GROUP_CREATION_STEPS.MEMBERS);

      setGroupData({
        members: [],
        name: "",
        description: "",
      });
    };

      const handleMembersChange = (
      members: SearchedUser[]
    ) => {
      setGroupData((previous) => ({
        ...previous,
        members,
      }));
    };

    const handleGroupNameChange = (
      name: string
    ) => {
      setGroupData((previous) => ({
        ...previous,
        name,
      }));
    };

    const handleGroupDescriptionChange = (
      description: string
    ) => {
      setGroupData((previous) => ({
        ...previous,
        description,
      }));
    };

  const closeDialog = () => {
    resetState();
    onOpenChange(false);
  };

  const handleBack = () => {
    if (
      conversationType === "GROUP" &&
      groupCreationStep ===
        GROUP_CREATION_STEPS.DETAILS
    ) {
      setGroupCreationStep(
        GROUP_CREATION_STEPS.MEMBERS
      );

      return;
    }

    resetState();
  };

  const handleOpenChange = (
    open: boolean
  ) => {
    if (isPending) {
      return;
    }

    if (!open) {
      closeDialog();
      return;
    }

    onOpenChange(true);
  };

  const handleCreateGroup = () => {
    createConversation(
      {
        type: "GROUP",
        participantIds: groupData.members.map(
          ({ id }) => id
        ),
        name: groupData.name,
        description: groupData.description,
      },
      {
        onSuccess: () => {
          closeDialog();

          toast.success("Group created successfully.");
        },

        onError: (error) => {
          toast.error(error.message);
        },
      }
    );
  };

  const title =
    conversationType === null
      ? "New Conversation"
      : conversationType === "DIRECT"
      ? "New Direct Message"
      : groupCreationStep ===
        GROUP_CREATION_STEPS.MEMBERS
      ? "New Group"
      : "Group Details";

  const description =
    conversationType === null
      ? "Choose what you want to create."
      : conversationType === "DIRECT"
      ? "Search for a user to start chatting."
      : groupCreationStep ===
        GROUP_CREATION_STEPS.MEMBERS
      ? "Choose members for your new group."
      : "Give your group a name and description.";

  return (
    <Dialog
      open={open}
      onOpenChange={
        handleOpenChange
      }
    >
      <DialogContent>
        <DialogHeader>
          {conversationType && (
            <Button
              type="button"
              variant="ghost"
              size="sm"
              disabled={isPending}
              onClick={handleBack}
              className="mb-2 w-fit px-0"
            >
              <ArrowLeft className="mr-1 h-4 w-4" />
              Back
            </Button>
          )}

          <DialogTitle>
            {title}
          </DialogTitle>

          <DialogDescription>
            {description}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          {!conversationType && (
            <ConversationTypeSelector
              onConversationTypeChange={
                setConversationType
              }
            />
          )}

          {conversationType ===
            "DIRECT" && (
            <DirectConversation
              onConversationCreated={
                closeDialog
              }
            />
          )}

          {conversationType === "GROUP" &&
            groupCreationStep ===
              GROUP_CREATION_STEPS.MEMBERS && (
              <GroupMemberSelection
                groupMembers={groupData.members}
                onGroupMembersChange={handleMembersChange}
                onNext={() =>
                  setGroupCreationStep(
                    GROUP_CREATION_STEPS.DETAILS
                  )
                }
              />
          )}

          {conversationType === "GROUP" &&
            groupCreationStep ===
              GROUP_CREATION_STEPS.DETAILS && (
              <GroupDetailsForm
                groupMembers={groupData.members}
                groupName={groupData.name}
                groupDescription={groupData.description}
                onGroupNameChange={handleGroupNameChange}
                onGroupDescriptionChange={
                    handleGroupDescriptionChange
                }
                isPending={isPending}
                onCreate={handleCreateGroup}
              />
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}