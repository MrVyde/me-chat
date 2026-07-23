import { AuthCard } from "@/components/auth/auth-card";
import { RegisterForm } from "@/components/auth/register-form";
import { GuestGuard } from "@/components/auth/guest-guard";

export default function RegisterPage() {
  return (
    <GuestGuard>
        <AuthCard
        title="Create account"
        subtitle="Join MeChat and start chatting."
        >
        <RegisterForm />
        </AuthCard>
    </GuestGuard>
  );
}