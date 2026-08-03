export const STALE_TIME = {
  USER: 10 * 60 * 1000,
  CHAT: 5 * 60 * 1000,
} as const;

export const SEARCH = {
  MIN_QUERY_LENGTH: 2,
  DEBOUNCE_DELAY: 300,
} as const;