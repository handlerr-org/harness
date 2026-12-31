export type Api<Role extends string> = {
  method: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
  /** パスの変数は OpenAPI と同じ `{id}` の形で書く */
  path: `/${string}`;
  /** 何をする API か */
  summary: string;
  /** 呼べる人。ログインなしで呼べるなら "public" */
  access: "public" | readonly [Role, ...Role[]];
};

/** プロダクトの役割を渡して、API 一覧を定義する関数を作る */
export const apiListOf =
  <Role extends string>() =>
  <const T extends Record<string, Api<Role>>>(apis: T): T => {
    const seen = new Map<string, string>();
    for (const [id, { method, path }] of Object.entries(apis)) {
      const key = `${method} ${path.replace(/\{[^}]*\}/g, "{}")}`;
      const other = seen.get(key);
      if (other)
        throw new Error(`${other} と ${id} のメソッドとパスが重複しています: ${method} ${path}`);
      seen.set(key, id);
    }
    return apis;
  };

/** API 一覧を Markdown の表にする */
export const toMarkdown = (apis: Record<string, Api<string>>): string =>
  [
    "| ID | メソッド | パス | 内容 | 呼べる人 |",
    "| --- | --- | --- | --- | --- |",
    ...Object.entries(apis).map(([id, api]) => {
      const access = api.access === "public" ? "誰でも" : api.access.join(", ");
      return `| ${id} | ${api.method} | \`${api.path}\` | ${api.summary} | ${access} |`;
    }),
  ].join("\n");
