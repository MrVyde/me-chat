"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

import { useMe } from "@/hooks/auth/use-me";
import { PageLoader } from "@/components/ui/page-loader";

export default function HomePage() {
  const router = useRouter();

  const {
    data: user,
    isLoading,
    isError,
  } = useMe();

  useEffect(() => {
    if (isLoading) return;

    if (user) {
      router.replace("/chat");
      return;
    }

    if (isError) {
      router.replace("/login");
    }
  }, [user, isError, isLoading, router]);

  return <PageLoader />;
}