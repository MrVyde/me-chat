"use client";

import {
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";

import { ApiError } from "@/lib/api";
import { queryKeys } from "@/lib/query";

import { userService } from "@/services/user.service";

import type { User } from "@/types/user";
import type { UpdateProfileData } from "@/schemas/user.schema";

export function useUpdateProfile() {
  const queryClient = useQueryClient();

  return useMutation<
    User,
    ApiError,
    UpdateProfileData
  >({
    mutationFn: userService.updateProfile,

    onSuccess: (user) => {
      queryClient.setQueryData(
        queryKeys.auth,
        user
      );
    },
  });
}