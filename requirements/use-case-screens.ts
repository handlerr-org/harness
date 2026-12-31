import type { Screen } from "./screen-list.ts";
import type { UseCaseList } from "./use-case-list.ts";

/** ユースケースごとに、行う画面を並べる。その画面一覧で行わないユースケースは書かない */
export type UseCaseScreens<UseCaseId extends string, ScreenId extends string> = {
  readonly [K in UseCaseId]?: readonly [ScreenId, ...ScreenId[]];
};

/** どの画面でも行わないユースケースと、その理由 */
export type UseCasesWithoutScreen<UseCaseId extends string> = {
  readonly [K in UseCaseId]?: string;
};

/** どのユースケースでも使われていない画面 */
export type UnusedScreen<
  ScreenId extends string,
  Links extends Record<string, readonly string[]>,
> = Exclude<ScreenId, Links[keyof Links][number]>;

/** 画面のひも付けにも、画面がないものにも書かれていないユースケース。Links には全部をユニオンで渡す */
export type UnlinkedUseCase<UseCaseId extends string, Links> = Exclude<
  UseCaseId,
  Links extends unknown ? keyof Links : never
>;

/** ユースケースと画面の対応を Markdown の表にする。Web とモバイルなど、複数の画面一覧を並べて比べられる */
export const toMarkdown = <UseCaseId extends string>(
  useCases: Readonly<Record<UseCaseId, UseCaseList<string>[string]>>,
  platforms: Readonly<
    Record<
      string,
      {
        links: UseCaseScreens<UseCaseId, string>;
        screens: Readonly<Record<string, Screen<string>>>;
      }
    >
  >,
): string => {
  const labels = Object.keys(platforms);
  return [
    `| ユースケース | ${labels.join(" | ")} |`,
    `| --- | ${labels.map(() => "---").join(" | ")} |`,
    ...(Object.keys(useCases) as UseCaseId[]).map((id) => {
      const cells = Object.values(platforms).map(
        ({ links, screens }) =>
          links[id]?.map((screenId) => screens[screenId]?.name).join("<br>") ?? "なし",
      );
      return `| ${useCases[id].name} | ${cells.join(" | ")} |`;
    }),
  ].join("\n");
};
