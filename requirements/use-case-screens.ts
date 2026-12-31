import type { Screen } from "./screen-list.ts";
import type { UseCaseList } from "./use-case-list.ts";

/** ユースケースごとに、行う画面を並べる。画面がないユースケースは空にする */
export type UseCaseScreens<UseCaseId extends string, ScreenId extends string> = Readonly<
  Record<UseCaseId, readonly ScreenId[]>
>;

/** どのユースケースでも使われていない画面 */
export type UnusedScreen<
  ScreenId extends string,
  Links extends Record<string, readonly string[]>,
> = Exclude<ScreenId, Links[keyof Links][number]>;

/** ユースケースと画面の対応を Markdown の表にする。Web とモバイルを並べて比べられる */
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
          links[id].map((screenId) => screens[screenId]?.name).join("<br>") || "なし",
      );
      return `| ${useCases[id].name} | ${cells.join(" | ")} |`;
    }),
  ].join("\n");
};
