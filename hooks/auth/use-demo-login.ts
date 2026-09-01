"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";

import { authService } from "@/services/auth.service";
import { queryKeys } from "@/lib/query";
import { ApiError } from "@/lib/api";
import type { AuthResponse } from "@/types/auth";

export function useDemoLogin() {
  const queryClient = useQueryClient();

  return useMutation<AuthResponse, ApiError>({
    mutationFn: authService.demoLogin,

    onSuccess: ({ user }) => {
      queryClient.setQueryData(
        queryKeys.auth,
        user
      );
    },
  });
}