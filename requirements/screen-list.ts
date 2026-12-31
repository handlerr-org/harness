/** Web とモバイルに共通の項目 */
export type Screen<Role extends string> = {
  /** 画面の名前 */
  name: string;
  /** 利用者がこの画面でできること */
  purpose: string;
  /** 開ける人。ログインなしで開けるなら "public" */
  access: "public" | readonly [Role, ...Role[]];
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

const toTable = (
  label: string,
  screens: Readonly<Record<string, Screen<string>>>,
  pathOf: (id: string) => string | undefined,
): string =>
  [
    `| ID | 画面 | ${label} | できること | 開ける人 |`,
    "| --- | --- | --- | --- | --- |",
    ...Object.entries(screens).map(([id, { name, purpose, access }]) => {
      const path = pathOf(id);
      const who = access === "public" ? "誰でも" : access.join(", ");
      return `| ${id} | ${name} | ${path ? `\`${path}\`` : "なし"} | ${purpose} | ${who} |`;
    }),
  ].join("\n");

export const webToMarkdown = (screens: Readonly<Record<string, WebScreen<string>>>): string =>
  toTable("パス", screens, (id) => screens[id]?.path);

export const mobileToMarkdown = (screens: Readonly<Record<string, MobileScreen<string>>>): string =>
  toTable("ディープリンク", screens, (id) => screens[id]?.deepLink);
