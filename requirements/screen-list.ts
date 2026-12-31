import { type Access, type RoleNames, accessToText } from "./roles.ts";

/** Web とモバイルに共通の項目 */
export type Screen<Role extends string> = {
  /** 画面の名前 */
  name: string;
  /** 利用者がこの画面でできること */
  purpose: string;
  /** 開ける人。ログインなしで開けるなら "public" */
  access: Access<Role>;
};

export type WebScreen<Role extends string> = Screen<Role> & {
  /** URL のパス。変数は API 一覧と同じ `{id}` の形で書く */
  path: `/${string}`;
};

export type MobileScreen<Role extends string> = Screen<Role> & {
  /** 通知や外部のリンクから直接開く画面だけに書く。変数は `{id}` の形で書く */
  deepLink?: `/${string}`;
};

const assertUnique = (label: string, entries: [id: string, path: string | undefined][]): void => {
  const seen = new Map<string, string>();
  for (const [id, path] of entries) {
    if (path === undefined) continue;
    const key = path.replace(/\{[^}]*\}/g, "{}");
    const other = seen.get(key);
    if (other) throw new Error(`${other} と ${id} の${label}が重複しています: ${path}`);
    seen.set(key, id);
  }
};

/** プロダクトの役割を渡して、Web の画面一覧を定義する関数を作る。キーは画面 ID */
export const webScreenListOf =
  <Role extends string>() =>
  <const T extends Record<string, WebScreen<Role>>>(screens: T): T => {
    assertUnique(
      "パス",
      Object.entries(screens).map(([id, s]) => [id, s.path]),
    );
    return screens;
  };

/** プロダクトの役割を渡して、モバイルアプリの画面一覧を定義する関数を作る。キーは画面 ID */
export const mobileScreenListOf =
  <Role extends string>() =>
  <const T extends Record<string, MobileScreen<Role>>>(screens: T): T => {
    assertUnique(
      "ディープリンク",
      Object.entries(screens).map(([id, s]) => [id, s.deepLink]),
    );
    return screens;
  };

const toTable = <Role extends string>(
  label: string,
  rows: [id: string, screen: Screen<Role>, path: string | undefined][],
  roles: RoleNames<Role>,
): string =>
  [
    `| ID | 画面 | ${label} | できること | 開ける人 |`,
    "| --- | --- | --- | --- | --- |",
    ...rows.map(
      ([id, { name, purpose, access }, path]) =>
        `| ${id} | ${name} | ${path ? `\`${path}\`` : "なし"} | ${purpose} | ${accessToText(access, roles)} |`,
    ),
  ].join("\n");

export const webToMarkdown = <Role extends string>(
  screens: Readonly<Record<string, WebScreen<Role>>>,
  roles: RoleNames<Role>,
): string =>
  toTable(
    "パス",
    Object.entries(screens).map(([id, s]) => [id, s, s.path]),
    roles,
  );

export const mobileToMarkdown = <Role extends string>(
  screens: Readonly<Record<string, MobileScreen<Role>>>,
  roles: RoleNames<Role>,
): string =>
  toTable(
    "ディープリンク",
    Object.entries(screens).map(([id, s]) => [id, s, s.deepLink]),
    roles,
  );
