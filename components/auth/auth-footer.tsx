"use client";

import Link from "next/link";

type Props = {
  text: string;
  linkText: string;
  href: string;
};

export function AuthFooter({
  text,
  linkText,
  href,
}: Props) {
  return (
    <p className="mt-5 text-center text-sm text-muted-foreground">
      {text}{" "}
      <Link
        href={href}
        className="font-medium text-blue-600 hover:underline"
      >
        {linkText}
      </Link>
    </p>
  );
}