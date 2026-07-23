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

  const {
    data: user,
    isLoading,
    isSuccess,
  } = useMe();

  useEffect(() => {
    if (isSuccess && user) {
      router.replace("/chat");
    }
  }, [isSuccess, user, router]);

  if (isLoading) {
    return <PageLoader />;
  }

  if (user) {
    return null;
  }

  return children;
}