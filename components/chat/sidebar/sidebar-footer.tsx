"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

import { UserAvatar } from "@/components/shared/user-avatar";
import { Button } from "@/components/ui/button";

import { EditProfileDialog } from "@/components/chat/profile";

import { useCurrentUser } from "@/hooks/auth/use-current-user";
import { useLogout } from "@/hooks/auth/use-logout";

export function SidebarFooter() {
  const router = useRouter();

  const [open, setOpen] = useState(false);

  const { user: me } = useCurrentUser();

  const logout = useLogout();

  if (!me) {
    return null;
  }

  const handleLogout = () => {
    logout.mutate(undefined, {
      onSuccess: () => {
        toast.success(
          "Logged out successfully."
        );
        router.replace("/login");
      },

      onError: (error) => {
        toast.error(error.message);
      },
    });
  };

  return (
    <>
      <footer className="border-t p-4">
        <div className="flex items-center gap-3">
          <UserAvatar
            name={me.profile.displayName}
            avatarUrl={
              me.profile.avatar?.url ?? null
            }
            size={40}
          />

          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium">
              {me.profile.displayName}
            </p>

            <p className="truncate text-xs text-muted-foreground">
              @{me.username}
            </p>
          </div>
        </div>

        <div className="mt-4 space-y-2">
          <Button
            type="button"
            variant="outline"
            className="w-full"
            onClick={() => setOpen(true)}
          >
            Edit Profile
          </Button>

          <Button
            type="button"
            variant="destructive"
            className="w-full"
            disabled={logout.isPending}
            onClick={handleLogout}
          >
            {logout.isPending
              ? "Logging out..."
              : "Logout"}
          </Button>
        </div>
      </footer>

      <EditProfileDialog
        open={open}
        onOpenChange={setOpen}
      />
    </>
  );
}