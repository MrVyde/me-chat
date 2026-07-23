"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useMe } from "@/hooks/auth/use-me";
import { PageLoader } from "@/components/ui/page-loader";

type Props = {
  children: React.ReactNode;
};

export function AuthGuard({
  children,
}: Props) {
  const router = useRouter();

  const {
    isLoading,
    isError,
  } = useMe();

  useEffect(() => {
    if (isError) {
      router.replace("/login");
    }
  }, [isError, router]);

  if (isLoading) {
    return <PageLoader />;
  }

  if (isError) {
    return null;
  }

  return children;
}