"use client";

import type { ReactNode } from "react";

import { UserAvatar } from "@/components/shared/user-avatar";

type Props = {
  title: string;
  subtitle?: string;
  avatarUrl: string | null;
  avatarSize?: number;
  children?: ReactNode;
};

export function InfoHeader({
  title,
  subtitle,
  avatarUrl,
  avatarSize = 96,
  children,
}: Props) {
  return (
    <div className="flex flex-col items-center text-center">
      <UserAvatar
        name={title}
        avatarUrl={avatarUrl}
        size={avatarSize}
      />

      <h2 className="mt-4 text-xl font-semibold">
        {title}
      </h2>

      {subtitle && (
        <p className="text-sm text-muted-foreground">
          {subtitle}
        </p>
      )}

      {children}
    </div>
  );
}