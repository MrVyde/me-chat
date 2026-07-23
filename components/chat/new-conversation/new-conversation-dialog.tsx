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

import { ConversationTypeSelector } from "./conversation-type-selector";
import { DirectConversation } from "./direct/direct-conversation";
import { GroupMemberSelection } from "./group/group-member-selection";
import { GroupDetailsForm } from "./group/group-details-form";
import { useCreateConversation } from "@/hooks/conversations/use-create-conversation";

type Props = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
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

  const [groupCreationStep, setGroupCreationStep] =
    useState<GroupCreationStep>(
      GROUP_CREATION_STEPS.MEMBERS
    );

  const [
    groupMembers,
    setGroupMembers,
  ] = useState<SearchedUser[]>([]);

  const [groupName, setGroupName] =
    useState("");

  const [
    groupDescription,
    setGroupDescription,
  ] = useState("");

  const {
  mutateAsync: createConversation,
  isPending,
  } = useCreateConversation();

  const resetState = () => {
    setConversationType(null);

    setGroupCreationStep(
      GROUP_CREATION_STEPS.MEMBERS
    );

    setGroupMembers([]);

    setGroupName("");
    setGroupDescription("");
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
    if (!open) {
      closeDialog();
      return;
    }

    onOpenChange(true);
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
                groupMembers={groupMembers}
                onGroupMembersChange={
                  setGroupMembers
                }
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
                groupMembers={
                  groupMembers
                }
                groupName={groupName}
                groupDescription={
                  groupDescription
                }
                onGroupNameChange={
                  setGroupName
                }
                onGroupDescriptionChange={
                  setGroupDescription
                }
                onCreate={() => {
                  // Next step
                }}
              />
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}