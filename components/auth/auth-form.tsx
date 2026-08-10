"use client";

import {
  type FieldValues,
  type SubmitHandler,
  type UseFormReturn,
} from "react-hook-form";

import { Form } from "@/components/ui/form";
import { Button } from "@/components/ui/button";

type AuthFormProps<T extends FieldValues> = {
  form: UseFormReturn<T>;

  onSubmit: SubmitHandler<T>;

  children: React.ReactNode;

  submitText: string;

  isSubmitting?: boolean;
};

export function AuthForm<T extends FieldValues>({
  form,
  onSubmit,
  children,
  submitText,
  isSubmitting,
}: AuthFormProps<T>) {
  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="space-y-5"
      >
        {children}

        <Button
          type="submit"
          className="w-full"
          disabled={isSubmitting}
        >
          {isSubmitting
            ? "Please wait..."
            : submitText}
        </Button>
      </form>
    </Form>
  );
}