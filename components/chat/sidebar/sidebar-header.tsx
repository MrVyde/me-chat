"use client";

import { MoonStar, Plus } from "lucide-react";
import { useTheme } from "next-themes";

import { Button } from "@/components/ui/button";

type Props = {
  onNewChat?: () => void;
};

export function SidebarHeader({
  onNewChat,
}: Props) {
  const { theme, setTheme } = useTheme();

  return (
    <header className="space-y-4 border-b p-4">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-bold">
          MeChat
        </h1>

        <Button
          variant="ghost"
          onClick={() =>
            setTheme(
              theme === "dark"
                ? "light"
                : "dark"
            )
          }
          aria-label="Toggle theme"
        >
          <MoonStar className="h-5 w-5" />
        </Button>
      </div>

      <Button
        className="w-full gap-2"
        onClick={onNewChat}
      >
        <Plus className="h-4 w-4" />
        New Chat
      </Button>
    </header>
  );
}