import type { RoleNames } from "../roles.ts";

export const roles = {
  guest: "顧客（ログイン前）",
  customer: "顧客（ログイン後）",
  staff: "サロンのスタッフ",
  owner: "サロンの管理者",
  operator: "運営者",
} as const satisfies RoleNames<string>;

export type Role = keyof typeof roles;

export const actors = {
  ...roles,
  system: "システム（自動）",
} as const satisfies RoleNames<string>;

export type Actor = keyof typeof actors;
