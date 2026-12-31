import type { Api } from "./api-list.ts";
import type { UseCaseList } from "./use-case-list.ts";

/** ユースケースごとに、使う API を並べる。API を使わないユースケースは空にする */
export type UseCaseApis<UseCaseId extends string, ApiId extends string> = Readonly<
  Record<UseCaseId, readonly ApiId[]>
>;

/** どのユースケースからも使われていない API */
export type UnusedApi<
  ApiId extends string,
  Links extends Record<string, readonly string[]>,
> = Exclude<ApiId, Links[keyof Links][number]>;

/** ユースケースと API の対応を Markdown の表にする */
export const toMarkdown = <UseCaseId extends string, ApiId extends string>(
  links: UseCaseApis<UseCaseId, ApiId>,
  useCases: Pick<UseCaseList<string>, UseCaseId>,
  apis: Readonly<Record<ApiId, Api<string>>>,
): string =>
  [
    "| ユースケース | API |",
    "| --- | --- |",
    ...(Object.keys(links) as UseCaseId[]).map((id) => {
      const used = links[id].map((apiId) => `\`${apis[apiId].method} ${apis[apiId].path}\``);
      return `| ${useCases[id].name} | ${used.join("<br>") || "なし"} |`;
    }),
  ].join("\n");
