"use client";

import {
  MessageCircle,
  Users,
  UsersRound,
} from "lucide-react";
import { cn } from "@/lib/utils";

type SidebarTab = "chats" | "friends" | "groups";

type Props = {
  activeTab: SidebarTab;
  onTabChange: (tab: SidebarTab) => void;
};

const tabs = [
  {
    label: "Chats",
    value: "chats" as const,
    icon: MessageCircle,
  },
  {
    label: "Friends",
    value: "friends" as const,
    icon: Users,
  },
  {
    label: "Groups",
    value: "groups" as const,
    icon: UsersRound,
  },
];

export function SidebarTabs({
  activeTab,
  onTabChange,
}: Props) {
  return (
    <nav className="border-b p-2">
      <ul className="flex gap-2">
        {tabs.map((tab) => {
          const Icon = tab.icon;

          return (
            <button
              key={tab.label}
              type="button"
              onClick={() => onTabChange(tab.value)}
              className={cn(
                "flex flex-1 items-center justify-center gap-2 rounded-md px-3 py-2 text-sm hover:bg-muted",
                activeTab === tab.value && "bg-muted font-medium"
              )}
            >
              <Icon className="h-4 w-4" />
              {tab.label}
            </button>
          );
        })}
      </ul>
    </nav>
  );
}