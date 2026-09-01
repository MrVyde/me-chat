"use client";

import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { AuthForm } from "./auth-form";
import { AuthFooter } from "./auth-footer";
import { FormInput } from "../forms/form-input";

import { toast } from "sonner";

import {
  registerSchema,
  type RegisterFormData,
} from "@/schemas/auth.schema";

import { useRegister } from "@/hooks/auth/use-register";

export function RegisterForm() {
  const router = useRouter();

  const form = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      email: "",
      username: "",
      password: "",
      confirmPassword: "",
    },
  });

  const register = useRegister();

  const onSubmit = (values: RegisterFormData) => {
    register.mutate(values, {
      onSuccess: () => {
        toast.success("Account created successfully!");
        router.replace("/chat");
      },

      onError: (error) => {
        toast.error(error.message);
      },
    });
  };

  return (
    <>
      <AuthForm
        form={form}
        onSubmit={onSubmit}
        submitText="Create Account"
        isSubmitting={register.isPending}
      >
        <FormInput
          control={form.control}
          name="email"
          label="Email"
          placeholder="Enter your email"
          type="email"
        />

        <FormInput
          control={form.control}
          name="username"
          label="Username"
          placeholder="Choose a username"
        />

        <FormInput
          control={form.control}
          name="password"
          label="Password"
          placeholder="Create a password"
          type="password"
        />

        <FormInput
          control={form.control}
          name="confirmPassword"
          label="Confirm Password"
          placeholder="Confirm your password"
          type="password"
        />
      </AuthForm>

      <AuthFooter
        text="Already have an account?"
        linkText="Sign in"
        href="/login"
      />
    </>
  );
}

export default RegisterForm;