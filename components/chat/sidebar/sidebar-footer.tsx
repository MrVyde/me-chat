"use client";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";

export function SidebarFooter() {
  return (
    <footer className="border-t p-4">

      <div className="flex items-center gap-3">

        <Avatar>
          <AvatarFallback>
            JD
          </AvatarFallback>
        </Avatar>

        <div>

          <p className="text-sm font-medium">
            John Doe
          </p>

          <p className="text-xs text-muted-foreground">
            @johndoe
          </p>

        </div>

      </div>

    </footer>
  );
}