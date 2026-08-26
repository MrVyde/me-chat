export type PresenceEntry = {
  isOnline: boolean;
  lastSeenAt: string | null;
};

export type PresenceState = {
  hydrated: boolean;
  users: Record<string, PresenceEntry>;
};