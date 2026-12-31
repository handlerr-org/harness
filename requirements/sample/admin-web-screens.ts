import { webScreenListOf } from "../screen-list.ts";
import type { Role } from "./roles.ts";

export const adminWebScreens = webScreenListOf<Role>()({
  login: {
    name: "ログイン",
    path: "/login",
    purpose: "ログインする",
    access: "public",
  },
  schedule: {
    name: "予約表",
    path: "/schedule",
    purpose: "1 日の予約を時間の順に見る",
    access: ["staff"],
  },
  businessHours: {
    name: "受付時間の設定",
    path: "/business-hours",
    purpose: "曜日ごとの受付時間と休みを変える",
    access: ["staff"],
  },
});

export type AdminWebScreenId = keyof typeof adminWebScreens;
