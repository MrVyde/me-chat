import { z } from "zod";

export const loginSchema = z.object({
  emailOrUsername: z
    .string()
    .min(1, "Email or username is required"),

  password: z
    .string()
    .min(6, "Password must be at least 6 characters"),
});

export type LoginFormData =
  z.infer<typeof loginSchema>;

export const registerSchema = z
  .object({
    email: z
      .email("Enter a valid email address"),

    username: z
      .string()
      .min(3, "Username must be at least 3 characters")
      .max(20),

    password: z
      .string()
      .min(6, "Password must be at least 6 characters"),

    confirmPassword: z.string(),
  })
  .refine(
    (data) =>
      data.password === data.confirmPassword,
    {
      message: "Passwords do not match",
      path: ["confirmPassword"],
    }
  );

export type RegisterFormData =
  z.infer<typeof registerSchema>;