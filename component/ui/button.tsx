import { cn } from "@/lib/utils";
import { ButtonHTMLAttributes } from "react";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "ghost" | "danger";
};

export function Button({
  className,
  variant = "primary",
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center rounded-md px-4 py-2 text-sm font-medium transition",
        "disabled:opacity-50 disabled:pointer-events-none",

        variant === "primary" &&
          "bg-indigo-600 text-white hover:bg-indigo-700",

        variant === "secondary" &&
          "bg-zinc-200 text-zinc-900 hover:bg-zinc-300",

        variant === "ghost" &&
          "bg-transparent hover:bg-zinc-100 text-zinc-700",

        variant === "danger" &&
          "bg-red-600 text-white hover:bg-red-700",

        className
      )}
      {...props}
    />
  );
}