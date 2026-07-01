"use client";

import { useMe } from "@/hooks/auth/use-me";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

export function SidebarFooter() {
  const { data: me } = useMe();

  if (!me) return null;

  return (
    <footer className="border-t p-4">
      <div className="flex items-center gap-3">
        <Avatar>
          <AvatarFallback>
            {me.profile?.displayName
              ?.charAt(0)
              .toUpperCase() ?? "U"}
          </AvatarFallback>
        </Avatar>

        <div className="min-w-0">
          <p className="truncate text-sm font-medium">
            {me.profile?.displayName}
          </p>

          <p className="truncate text-xs text-muted-foreground">
            @{me.username}
          </p>
        </div>
      </div>
    </footer>
  );
}