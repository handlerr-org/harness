/** 役割やアクターの ID と、表に出す名前 */
export type RoleNames<Role extends string> = Readonly<Record<Role, string>>;

/** 使える人。ログイン前も後も、誰でも使えるなら "public" */
export type Access<Role extends string> = "public" | readonly [Role, ...Role[]];

export const accessToText = <Role extends string>(
  access: Access<Role>,
  roles: RoleNames<Role>,
): string => (access === "public" ? "誰でも" : access.map((role) => roles[role]).join(", "));

/** 役割ごとの URL のプレフィックス。同じ画面や API を使う役割には、同じものを付ける */
export type PathPrefixes<Role extends string> = Readonly<Record<Role | "public", `/${string}`>>;

/** パスが、使える人のプレフィックスで始まっているかを確かめる。トップの `/` だけは付けなくてよい */
export const assertPrefix = <Role extends string>(
  id: string,
  path: string,
  access: Access<Role>,
  prefixes: PathPrefixes<Role>,
): void => {
  if (path === "/") return;
  const expected = [
    ...new Set(access === "public" ? [prefixes.public] : access.map((role) => prefixes[role])),
  ];
  if (expected.length > 1) {
    throw new Error(
      `${id} はプレフィックスの違う役割が使うので、分けてください: ${expected.join(", ")}`,
    );
  }
  if (!expected.some((prefix) => path === prefix || path.startsWith(`${prefix}/`))) {
    throw new Error(`${id} のパスは ${expected[0]} で始めてください: ${path}`);
  }
};
