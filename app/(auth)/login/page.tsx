import { AuthCard } from "@/components/auth/auth-card";
import { LoginForm } from "@/components/auth/login-form";

export default function LoginPage() {
  return (
        <AuthCard
        title="Welcome back"
        subtitle="Sign in to continue chatting."
        >
        <LoginForm />
        </AuthCard>
  );
}