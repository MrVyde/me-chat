"use client";

import type {
  Control,
  FieldValues,
  Path,
} from "react-hook-form";

import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";

import { Input } from "@/components/ui/input";

type FormInputProps<
  T extends FieldValues
> = {
  control: Control<T>;
  name: Path<T>;

  label: string;

  placeholder?: string;

  type?: string;

  disabled?: boolean;
};

export function FormInput<
  T extends FieldValues
>({
  control,
  name,
  label,
  placeholder,
  type = "text",
  disabled = false,
}: FormInputProps<T>) {
  return (
    <FormField
      control={control}
      name={name}
      render={({ field }) => (
        <FormItem>
          <FormLabel>{label}</FormLabel>

          <FormControl>
            <Input
              {...field}
              type={type}
              placeholder={placeholder}
              disabled={disabled}
            />
          </FormControl>

          <FormMessage />
        </FormItem>
      )}
    />
  );
}