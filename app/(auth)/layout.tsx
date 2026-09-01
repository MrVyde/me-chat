import { AuthLogo } from "@/components/auth/auth-logo";
import { GuestGuard } from "@/components/auth/guest-guard";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <GuestGuard>
      <main className="flex min-h-screen items-center justify-center bg-gradient-to-br from-slate-50 via-white to-slate-100 px-4 dark:from-zinc-950 dark:via-zinc-900 dark:to-black">
        <div className="flex w-full max-w-md flex-col items-center gap-8">
          <AuthLogo />

          {children}
        </div>
      </main>
    </GuestGuard>
  );
}