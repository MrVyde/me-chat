import { InputHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type InputProps = InputHTMLAttributes<HTMLInputElement>;

export function Input({ className, ...props }: InputProps) {
  return (
    <input
      className={cn(
        "w-full rounded-md border border-zinc-300 bg-white px-3 py-2 text-sm outline-none",
        "focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500",
        "dark:bg-zinc-900 dark:border-zinc-700 dark:text-white",
        className
      )}
      {...props}
    />
  );
}