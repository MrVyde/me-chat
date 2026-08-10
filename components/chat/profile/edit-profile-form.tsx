"use client";

import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Form } from "@/components/ui/form";

import {
  FormInput,
  FormTextarea,
} from "@/components/forms";

import { useMe } from "@/hooks/auth/use-me";
import { useUpdateProfile } from "@/hooks/profile";

import {
  updateProfileSchema,
  type UpdateProfileData,
} from "@/schemas/user.schema";

type Props = {
  onSuccess?: () => void;
};

export function EditProfileForm({
  onSuccess,
}: Props) {
  const { data: user } = useMe();

  const {
    mutate: updateProfile,
    isPending,
  } = useUpdateProfile();

  const form =
    useForm<UpdateProfileData>({
      resolver: zodResolver(
        updateProfileSchema
      ),

      defaultValues: {
        displayName: "",
        bio: "",
      },
    });

  useEffect(() => {
    if (!user) {
      return;
    }

    form.reset({
      displayName:
        user.profile.displayName,
      bio: user.profile.bio ?? "",
    });
  }, [user, form]);

  const handleSubmit = (
    values: UpdateProfileData
  ) => {
    updateProfile(values, {
    onSuccess: () => {
        toast.success(
        "Profile updated successfully."
        );

        onSuccess?.();
    },

    onError: (error) => {
        toast.error(error.message);
    },
    });
  };

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(
          handleSubmit
        )}
        className="space-y-6"
      >
        <FormInput
        control={form.control}
        name="displayName"
        label="Display Name"
        placeholder="Display name"
        disabled={isPending}
        />

        <FormTextarea
        control={form.control}
        name="bio"
        label="Bio"
        placeholder="Tell people about yourself..."
        rows={4}
        disabled={isPending}
        />

        <Button
          type="submit"
          className="w-full"
          disabled={isPending}
        >
          {isPending
            ? "Saving..."
            : "Save Changes"}
        </Button>
      </form>
    </Form>
  );
}