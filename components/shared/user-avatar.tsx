"use client";

import Image from "next/image";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

type Props = {
  name?: string;
  avatarUrl?: string | null;
  size?: number;
};

export function UserAvatar({
  name,
  avatarUrl,
  size = 36,
}: Props) {
  const fallback = name?.charAt(0).toUpperCase() ?? "U";

  return (
    <Avatar
      style={{
        width: size,
        height: size,
      }}
    >
      {avatarUrl ? (
        <Image
          src={avatarUrl}
          alt={name ?? "User"}
          width={size}
          height={size}
          className="rounded-full object-cover"
        />
      ) : (
        <AvatarFallback>{fallback}</AvatarFallback>
      )}
    </Avatar>
  );
}