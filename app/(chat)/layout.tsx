"use client";

import { AuthGuard } from "@/components/auth/auth-guard";
import { Sidebar } from "@/components/chat/sidebar";
import { useSocket } from "@/hooks/socket/use-socket";

function AuthenticatedChatLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  useSocket();

  return (
    <main className="h-screen overflow-hidden bg-background">
      <div className="grid h-full grid-cols-1 md:grid-cols-[320px_1fr]">
        <Sidebar />

        <section className="border-l bg-background">
          {children}
        </section>
      </div>
    </main>
  );
}

export default function ChatLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AuthGuard>
      <AuthenticatedChatLayout>
        {children}
      </AuthenticatedChatLayout>
    </AuthGuard>
  );
}