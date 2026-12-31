import { mobileScreenListOf } from "../screen-list.ts";
import type { Role } from "./roles.ts";

export const customerAppScreens = mobileScreenListOf<Role>()({
  home: {
    name: "ホーム",
    purpose: "次の予約を見て、サロンを探す",
    access: "public",
  },
  salonDetail: {
    name: "サロンの詳細",
    purpose: "メニューと料金、空き時間を見る",
    access: "public",
    deepLink: "/salons/{salonId}", // サロンが共有したリンクから開く
  },
  booking: {
    name: "予約",
    purpose: "メニューと時間を選んで予約する",
    access: ["customer"],
  },
  login: {
    name: "ログイン",
    purpose: "ログインする",
    access: "public",
  },
  appointmentDetail: {
    name: "予約の詳細",
    purpose: "予約の内容を確かめ、取り消す",
    access: ["customer"],
    deepLink: "/appointments/{appointmentId}", // 前日の通知から開く
  },
});

export type CustomerAppScreenId = keyof typeof customerAppScreens;
