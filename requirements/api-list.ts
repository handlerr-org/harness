import {
  type Access,
  type PathPrefixes,
  type RoleNames,
  accessToText,
  assertPrefix,
} from "./roles.ts";

export type Api<Role extends string> = {
  method: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
  /** パスの変数は OpenAPI と同じ `{id}` の形で書く */
  path: `/${string}`;
  /** 何をする API か */
  summary: string;
  /** 呼べる人。誰でも呼べるなら "public" */
  access: Access<Role>;
};

/** プロダクトの役割と URL のプレフィックスを渡して、API 一覧を定義する関数を作る */
export const apiListOf =
  <Role extends string>(prefixes: PathPrefixes<Role>) =>
  <const T extends Record<string, Api<Role>>>(apis: T): T => {
    const seen = new Map<string, string>();
    for (const [id, { method, path, access }] of Object.entries(apis)) {
      assertPrefix(id, path, access, prefixes);
      const key = `${method} ${path.replace(/\{[^}]*\}/g, "{}")}`;
      const other = seen.get(key);
      if (other)
        throw new Error(`${other} と ${id} のメソッドとパスが重複しています: ${method} ${path}`);
      seen.set(key, id);
    }
    return apis;
  };

/** API 一覧を Markdown の表にする */
export const toMarkdown = <Role extends string>(
  apis: Readonly<Record<string, Api<Role>>>,
  roles: RoleNames<Role>,
): string =>
  [
    "| ID | メソッド | パス | 内容 | 呼べる人 |",
    "| --- | --- | --- | --- | --- |",
    ...Object.entries(apis).map(
      ([id, api]) =>
        `| ${id} | ${api.method} | \`${api.path}\` | ${api.summary} | ${accessToText(api.access, roles)} |`,
    ),
  ].join("\n");
