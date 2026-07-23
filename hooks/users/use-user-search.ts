"use client";

import { useQuery } from "@tanstack/react-query";

import { queryKeys } from "@/lib/query";
import { userService } from "@/services/user.service";
import { useDebounce } from "@/hooks/use-debounce";
import { SEARCH } from "@/lib/constants/query";

export function useUserSearch(query: string) {
  const debouncedQuery = useDebounce(query);

  const trimmedQuery = debouncedQuery.trim();

  return useQuery({
    queryKey: queryKeys.users(trimmedQuery),

    queryFn: () =>
      userService.searchUsers(trimmedQuery),

    enabled:
        trimmedQuery.length >= SEARCH.MIN_QUERY_LENGTH,
  });
}