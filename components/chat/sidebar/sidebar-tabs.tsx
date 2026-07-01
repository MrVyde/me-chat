"use client";

import {
  MessageCircle,
  Users,
  UsersRound,
} from "lucide-react";

const tabs = [
  {
    label: "Chats",
    icon: MessageCircle,
  },
  {
    label: "Friends",
    icon: Users,
  },
  {
    label: "Groups",
    icon: UsersRound,
  },
];

export function SidebarTabs() {
  return (
    <nav className="border-b p-2">

      <ul className="flex gap-2">

        {tabs.map((tab) => {
          const Icon = tab.icon;

          return (
            <button
              key={tab.label}
              className="flex flex-1 items-center justify-center gap-2 rounded-md px-3 py-2 text-sm hover:bg-muted"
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