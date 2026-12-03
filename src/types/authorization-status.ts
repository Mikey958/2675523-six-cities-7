export const AuthorizationStatus = {
  Unknown: 'UNKNOWN',
  NoAuth: 'NO_AUTH',
  Auth: 'AUTH',
} as const;

export type AuthorizationStatus = typeof AuthorizationStatus[keyof typeof AuthorizationStatus];
