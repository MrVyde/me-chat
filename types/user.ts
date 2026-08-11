export interface UserProfile {
  id: string;
  displayName: string;
  bio: string | null;
  avatarId: string | null;
  avatar: {
  url: string;
  } | null;
}

export interface User {
  id: string;
  email: string;
  username: string;
  isOnline: boolean;
  lastSeenAt: string | null;
  profile: UserProfile;
}