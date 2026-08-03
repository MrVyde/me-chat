"use client";

import { useQuery } from "@tanstack/react-query";
import { authService } from "@/services/auth.service";
import { queryKeys } from "@/lib/query";
import { STALE_TIME } from "@/lib/constants/query";

export function useMe() {
  return useQuery({
    queryKey: queryKeys.auth,
    queryFn: authService.me,
    retry: false,
    staleTime: STALE_TIME.USER,
  });
}