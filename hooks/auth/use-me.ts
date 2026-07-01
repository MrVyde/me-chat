"use client";

import { useQuery } from "@tanstack/react-query";
import { authService } from "@/services/auth.service";
import { queryKeys } from "@/lib/query-keys";

export function useMe() {
  return useQuery({
    queryKey: queryKeys.auth,
    queryFn: () => authService.me(),
    staleTime: 1000 * 60 * 10, // 10 min
  });
}