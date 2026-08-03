"use client";

import { useRouter } from "next/navigation";
import { toast } from "sonner";

import { useCurrentUser } from "@/hooks/auth/use-current-user";
import { useLogout } from "@/hooks/auth/use-logout";

import {
  Avatar,
  AvatarFallback,
} from "@/components/ui/avatar";

export function SidebarFooter() {
  const router = useRouter();

  const { user: me } = useCurrentUser();
  const logout = useLogout();

  if (!me) return null;

  const handleLogout = () => {
    logout.mutate(undefined, {
      onSuccess: () => {
        toast.success("Logged out successfully.");
        router.replace("/login");
      },

      onError: (error) => {
        toast.error(error.message);
      },
    });
  };

  return (
    <footer className="border-t p-4">
      <div className="flex items-center gap-3">
        <Avatar>
          <AvatarFallback>
            {me.profile?.displayName?.charAt(0).toUpperCase() ?? "U"}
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

      <button
        onClick={handleLogout}
        disabled={logout.isPending}
        className="mt-4 w-full rounded-md border px-3 py-2 text-sm"
      >
        {logout.isPending ? "Logging out..." : "Logout"}
      </button>
    </footer>
  );
}