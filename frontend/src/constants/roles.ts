export const ROLES = {
  ADMIN: 'ADMIN',
  MANAGER: 'MANAGER',
  REVIEWER: 'REVIEWER'
} as const;

export type Role = typeof ROLES[keyof typeof ROLES];
