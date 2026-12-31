import type { PathPrefixes, RoleNames } from "../roles.ts";

export const roles = {
  guest: "顧客（ログイン前）",
  customer: "顧客（ログイン後）",
  staff: "サロンのスタッフ",
  owner: "サロンの管理者",
  operator: "運営者",
} as const satisfies RoleNames<string>;

export type Role = keyof typeof roles;

/** URL のプレフィックス。スタッフと管理者は同じ画面と API を使うので、同じにする */
export const prefixes = {
  public: "/public",
  guest: "/public",
  customer: "/customer",
  staff: "/org",
  owner: "/org",
  operator: "/admin",
} as const satisfies PathPrefixes<Role>;

export const actors = {
  ...roles,
  system: "システム（自動）",
} as const satisfies RoleNames<string>;

export type Actor = keyof typeof actors;
