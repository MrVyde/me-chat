import { User } from "@/types/user";

export function getDisplayName(user: User) {
  return user.profile.displayName || user.username || "Unknown";
}

export function getAvatarUrl(user: User) {
  return user.profile.avatarId;
}