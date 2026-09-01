"use client";

import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { AuthForm } from "./auth-form";
import { AuthFooter } from "./auth-footer";
import { FormInput } from "../forms/form-input";
import { toast } from "sonner";

import {
  loginSchema,
  type LoginFormData,
} from "@/schemas/auth.schema";

import { useLogin } from "@/hooks/auth/use-login";
import { useDemoLogin } from "@/hooks/auth/use-demo-login";

export function LoginForm() {
  const router = useRouter();

  const form = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      emailOrUsername: "",
      password: "",
    },
  });

  const login = useLogin();
  const demoLogin = useDemoLogin();

  const onSubmit = async (values: LoginFormData) => {
    login.mutate(values, {
      onSuccess: () => {
        toast.success("Welcome back!");
        router.replace("/chat");
      },

      onError: (error) => {
        toast.error(error.message);
      },
    });
  };

  return (
    <>
      <button
        type="button"
        onClick={() => {
          demoLogin.mutate(undefined, {
            onSuccess: () => {
              toast.success("Welcome to the demo!");
              router.replace("/chat");
            },
            onError: (error) => {
              toast.error(error.message);
            },
          });
        }}
        disabled={demoLogin.isPending}
        className="mb-5 block w-full text-center text-sm font-medium text-blue-600 hover:underline disabled:opacity-50"
      >
        {demoLogin.isPending
          ? "Starting demo..."
          : "Try the demo →"}
      </button>

      <AuthForm
        form={form}
        onSubmit={onSubmit}
        submitText="Sign In"
        isSubmitting={login.isPending}
      >
        <FormInput
          control={form.control}
          name="emailOrUsername"
          label="Email or Username"
          placeholder="Enter your email or username"
        />

        <FormInput
          control={form.control}
          name="password"
          label="Password"
          type="password"
          placeholder="Enter your password"
        />
      </AuthForm>

      <AuthFooter
        text="Don't have an account?"
        linkText="Create account"
        href="/register"
      />
    </>
  );
}

export default LoginForm;