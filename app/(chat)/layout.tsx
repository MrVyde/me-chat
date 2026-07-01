"use client";

import { useInitAuth } from "@/hooks/use-init-auth";
import { useAuthStore } from "@/store/auth-store";
import { Sidebar } from "@/components/chat/sidebar";
import { ProfilePanel } from "@/components/chat/profile/profile-panel";

export default function ChatLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  useInitAuth();

  const { user, loading } = useAuthStore();

  if (loading) {
    return (
      <div className="h-screen flex items-center justify-center">
        Loading...
      </div>
    );
  }

  if (!user) {
    return (
      <div className="h-screen flex items-center justify-center">
        Not authenticated
      </div>
    );
  }

  return (
    <main className="h-screen overflow-hidden bg-background">
      <div className="grid h-full grid-cols-1 lg:grid-cols-[340px_1fr_320px] md:grid-cols-[320px_1fr]">

        <Sidebar />

        <section className="border-x bg-background">
          {children}
        </section>

        <div className="hidden lg:block">
          <ProfilePanel />
        </div>

      </div>
    </main>
  );
}