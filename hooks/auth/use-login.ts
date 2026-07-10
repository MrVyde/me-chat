"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";

import { authService } from "@/services/auth.service";
import { queryKeys } from "@/lib/query";
import { ApiError } from "@/lib/api";
import type { AuthResponse, LoginData } from "@/types/auth";

export function useLogin() {
  const queryClient = useQueryClient();

  return useMutation<AuthResponse, ApiError, LoginData>({
    mutationFn: authService.login,

    onSuccess: ({ user }) => {
      queryClient.setQueryData(
        queryKeys.auth,
        user
      );
    },
  });
}