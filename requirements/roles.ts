/** 役割やアクターの ID と、表に出す名前 */
export type RoleNames<Role extends string> = Readonly<Record<Role, string>>;

/** 使える人。ログイン前も後も、誰でも使えるなら "public" */
export type Access<Role extends string> = "public" | readonly [Role, ...Role[]];

export const accessToText = <Role extends string>(
  access: Access<Role>,
  roles: RoleNames<Role>,
): string => (access === "public" ? "誰でも" : access.map((role) => roles[role]).join(", "));
