"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

import { useMe } from "@/hooks/auth/use-me";
import { PageLoader } from "@/components/ui/page-loader";

type Props = {
  children: React.ReactNode;
};

export function GuestGuard({
  children,
}: Props) {
  const router = useRouter();

  const { data: user, isLoading } = useMe();

  useEffect(() => {
    if (user) {
      router.replace("/chat");
    }
  }, [user, router]);

  if (isLoading || user) {
    return <PageLoader />;
  }

  return children;
}