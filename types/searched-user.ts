export interface SearchedUser {
  id: string;

  username: string;

  isOnline: boolean;

  lastSeenAt: string | null;

  profile: {
    displayName: string;

    avatarId: string | null;
  };
}