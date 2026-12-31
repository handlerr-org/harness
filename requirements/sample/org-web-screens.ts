import { webScreenListOf } from "../screen-list.ts";
import type { Role } from "./roles.ts";

export const orgWebScreens = webScreenListOf<Role>()({
  application: {
    name: "利用の申し込み",
    path: "/apply",
    purpose: "サロンの情報を入力して、利用を申し込む",
    access: "public",
  },
  login: {
    name: "ログイン",
    path: "/login",
    purpose: "ログインする",
    access: "public",
  },
  schedule: {
    name: "予約表",
    path: "/schedule",
    purpose: "1 日の予約を担当者ごとに見る",
    access: ["staff", "owner"],
  },
  menus: {
    name: "メニューの設定",
    path: "/menus",
    purpose: "メニューと料金、かかる時間を変える",
    access: ["owner"],
  },
  businessHours: {
    name: "受付時間の設定",
    path: "/business-hours",
    purpose: "曜日ごとの受付時間と休みを変える",
    access: ["owner"],
  },
  members: {
    name: "スタッフの管理",
    path: "/members",
    purpose: "スタッフを見て、招待する",
    access: ["owner"],
  },
  plan: {
    name: "契約プラン",
    path: "/plan",
    purpose: "今のプランを確かめ、変える",
    access: ["owner"],
  },
});

export type OrgWebScreenId = keyof typeof orgWebScreens;
