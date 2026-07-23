import { AuthCard } from "@/components/auth/auth-card";
import { LoginForm } from "@/components/auth/login-form";
import { GuestGuard } from "@/components/auth/guest-guard";

export default function LoginPage() {
  return (
    <GuestGuard>
        <AuthCard
        title="Welcome back"
        subtitle="Sign in to continue chatting."
        >
        <LoginForm />
        </AuthCard>
    </GuestGuard>
  );
}