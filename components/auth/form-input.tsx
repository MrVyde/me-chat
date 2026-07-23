"use client";

import {
  Control,
  Controller,
  FieldValues,
  Path,
} from "react-hook-form";

import { Input } from "@/components/ui/input";

type FormInputProps<T extends FieldValues> = {
  control: Control<T>;
  name: Path<T>;

  label: string;

  placeholder?: string;

  type?: string;
};

export function FormInput<T extends FieldValues>({
  control,
  name,
  label,
  placeholder,
  type = "text",
}: FormInputProps<T>) {
  return (
    <Controller
      control={control}
      name={name}
      render={({
        field,
        fieldState,
      }) => (
        <div className="space-y-2">
          <label className="text-sm font-medium">
            {label}
          </label>

          <Input
            {...field}
            type={type}
            placeholder={placeholder}
          />

          {fieldState.error && (
            <p className="text-sm text-red-500">
              {fieldState.error.message}
            </p>
          )}
        </div>
      )}
    />
  );
}