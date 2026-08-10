import { z } from "zod";

export const updateProfileSchema = z.object({
  displayName: z
    .string()
    .trim()
    .min(2, "Display name must be at least 2 characters.")
    .max(50, "Display name must be at most 50 characters."),

  bio: z
    .string()
    .trim()
    .max(160, "Bio must be at most 160 characters."),
});

export type UpdateProfileData = z.infer<
  typeof updateProfileSchema
>;