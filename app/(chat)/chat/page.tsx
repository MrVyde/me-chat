import { EmptyState } from "@/components/ui/empty-state";
import { MessageCircleMore } from "lucide-react";

export default function ChatPage() {
  return (
    <EmptyState
      icon={MessageCircleMore}
      title="Start a conversation"
      description="Select a chat from the sidebar or create a new one."
    />
  );
}