export function getDisplayName(user: any) {
  return (
    user?.profile?.displayName ||
    user?.username ||
    "Unknown"
  );
}

export function getAvatarUrl(user: any) {
  return user?.profile?.avatarId ?? null;
}