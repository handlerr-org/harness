// 例の一覧とひも付けを Markdown の表で出力する。
// 使い方: node requirements/example/print.ts
import { toMarkdown as apisToMarkdown } from "../api-list.ts";
import { mobileToMarkdown, webToMarkdown } from "../screen-list.ts";
import { toMarkdown as useCaseApisToMarkdown } from "../use-case-apis.ts";
import { toMarkdown as useCasesToMarkdown } from "../use-case-list.ts";
import { toMarkdown as useCaseScreensToMarkdown } from "../use-case-screens.ts";
import { apis } from "./apis.ts";
import { mobileScreens } from "./mobile-screens.ts";
import { useCaseApis } from "./use-case-apis.ts";
import { mobileLinks, webLinks } from "./use-case-screens.ts";
import { useCases } from "./use-cases.ts";
import { webScreens } from "./web-screens.ts";

const sections: [title: string, table: string][] = [
  ["ユースケース一覧", useCasesToMarkdown(useCases)],
  ["画面一覧（Web）", webToMarkdown(webScreens)],
  ["画面一覧（モバイル）", mobileToMarkdown(mobileScreens)],
  ["API 一覧", apisToMarkdown(apis)],
  [
    "ユースケースと画面",
    useCaseScreensToMarkdown(useCases, {
      Web: { links: webLinks, screens: webScreens },
      モバイル: { links: mobileLinks, screens: mobileScreens },
    }),
  ],
  ["ユースケースと API", useCaseApisToMarkdown(useCaseApis, useCases, apis)],
];

console.log(sections.map(([title, table]) => `## ${title}\n\n${table}`).join("\n\n"));
