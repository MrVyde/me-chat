"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";

import { authService } from "@/services/auth.service";
import { queryKeys } from "@/lib/query";
import type { RegisterFormData } from "@/schemas/auth.schema";
import { AuthResponse,} from "@/types/auth";
import { ApiError } from "@/lib/api";

export function useRegister() {
  const queryClient = useQueryClient();

  return useMutation<AuthResponse, ApiError, RegisterFormData>({
    mutationFn: ({ confirmPassword, ...data }: RegisterFormData) =>
      authService.register(data),

    onSuccess: ({ user }) => {
      queryClient.setQueryData(
        queryKeys.auth,
        user
      );
    },
  });
}