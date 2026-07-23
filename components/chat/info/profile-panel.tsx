"use client";

import { useCurrentUser } from "@/hooks/auth/use-current-user";
import { UserAvatar } from "@/components/shared/user-avatar";

export function ProfilePanel() {
  const { user: me } = useCurrentUser();

  if (!me) return null;

  return (
    <aside className="h-full border-l p-4 space-y-4">
      <div className="flex flex-col items-center gap-3">
        <UserAvatar
          name={me.profile?.displayName}
          avatarUrl={null} // will wire Media later
          size={64}
        />

        <div className="text-center">
          <p className="font-semibold">
            {me.profile?.displayName}
          </p>

          <p className="text-xs text-muted-foreground">
            @{me.username}
          </p>
        </div>
      </div>

      <div className="text-sm text-muted-foreground text-center">
        Your profile information
      </div>
    </aside>
  );
}