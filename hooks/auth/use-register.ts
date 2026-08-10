"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";

import { authService } from "@/services/auth.service";
import { queryKeys } from "@/lib/query";
import type { RegisterFormData } from "@/schemas/auth.schema";
import type { AuthResponse, RegisterData } from "@/types/auth";
import { ApiError } from "@/lib/api";

export function useRegister() {
  const queryClient = useQueryClient();

  return useMutation<AuthResponse, ApiError, RegisterFormData>({
    mutationFn: (formData) => {
      const data: RegisterData = {
        email: formData.email,
        username: formData.username,
        password: formData.password,
      };

      return authService.register(data);
    },

    onSuccess: ({ user }) => {
      queryClient.setQueryData(queryKeys.auth, user);
    },
  });
}