"use client";

import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { AuthForm } from "./auth-form";
import { FormInput } from "../forms/form-input";
import { toast } from "sonner";

import {
  loginSchema,
  type LoginFormData,
} from "@/schemas/auth.schema";

import { useLogin } from "@/hooks/auth/use-login";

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
  );
}

export default LoginForm;