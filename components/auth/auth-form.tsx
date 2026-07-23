"use client";

import {
  FieldValues,
  SubmitHandler,
  UseFormReturn,
} from "react-hook-form";

import { Button } from "@/components/ui/button";

type AuthFormProps<T extends FieldValues> = {
  form: UseFormReturn<T>;

  onSubmit: SubmitHandler<T>;

  children: React.ReactNode;

  submitText: string;

  loading?: boolean;
};

export function AuthForm<T extends FieldValues>({
  form,
  onSubmit,
  children,
  submitText,
  loading,
}: AuthFormProps<T>) {
  return (
    <form
      onSubmit={form.handleSubmit(onSubmit)}
      className="space-y-5"
    >
      {children}

      <Button
        type="submit"
        className="w-full"
        disabled={loading}
      >
        {loading
          ? "Please wait..."
          : submitText}
      </Button>
    </form>
  );
}