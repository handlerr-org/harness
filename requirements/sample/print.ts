// 例の一覧とひも付けを Markdown の表で出力する。
// 使い方: node requirements/sample/print.ts
import { toMarkdown as apisToMarkdown } from "../api-list.ts";
import { mobileToMarkdown, webToMarkdown } from "../screen-list.ts";
import { toMarkdown as useCaseApisToMarkdown } from "../use-case-apis.ts";
import { toMarkdown as useCasesToMarkdown } from "../use-case-list.ts";
import { toMarkdown as useCaseScreensToMarkdown } from "../use-case-screens.ts";
import { adminWebScreens } from "./admin-web-screens.ts";
import { apis } from "./apis.ts";
import { customerAppScreens } from "./customer-app-screens.ts";
import { customerWebScreens } from "./customer-web-screens.ts";
import { orgWebScreens } from "./org-web-screens.ts";
import { actors, roles } from "./roles.ts";
import { useCaseApis } from "./use-case-apis.ts";
import {
  adminWebLinks,
  customerAppLinks,
  customerWebLinks,
  orgWebLinks,
} from "./use-case-screens.ts";
import { useCaseGroups, useCases } from "./use-cases.ts";

const sections: [title: string, table: string][] = [
  ["ユースケース一覧", useCasesToMarkdown(useCases, actors, useCaseGroups)],
  ["画面一覧（顧客向け Web）", webToMarkdown(customerWebScreens, roles)],
  ["画面一覧（顧客向けアプリ）", mobileToMarkdown(customerAppScreens, roles)],
  ["画面一覧（サロン向け Web）", webToMarkdown(orgWebScreens, roles)],
  ["画面一覧（運営向け Web）", webToMarkdown(adminWebScreens, roles)],
  ["API 一覧", apisToMarkdown(apis, roles)],
  [
    "ユースケースと画面",
    useCaseScreensToMarkdown(useCases, {
      "顧客向け Web": { links: customerWebLinks, screens: customerWebScreens },
      顧客向けアプリ: { links: customerAppLinks, screens: customerAppScreens },
      "サロン向け Web": { links: orgWebLinks, screens: orgWebScreens },
      "運営向け Web": { links: adminWebLinks, screens: adminWebScreens },
    }),
  ],
  ["ユースケースと API", useCaseApisToMarkdown(useCaseApis, useCases, apis)],
];

console.log(sections.map(([title, table]) => `## ${title}\n\n${table}`).join("\n\n"));
