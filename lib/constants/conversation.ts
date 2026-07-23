export const GROUP_CREATION_STEPS = {
  MEMBERS: "members",
  DETAILS: "details",
} as const;

export type GroupCreationStep =
  (typeof GROUP_CREATION_STEPS)[keyof typeof GROUP_CREATION_STEPS];