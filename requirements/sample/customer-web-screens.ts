import { webScreenListOf } from "../screen-list.ts";
import type { Role } from "./roles.ts";

export const customerWebScreens = webScreenListOf<Role>()({
  salonSearch: {
    name: "サロンを探す",
    path: "/",
    purpose: "地域と日時でサロンを探す",
    access: "public",
  },
  salonDetail: {
    name: "サロンの詳細",
    path: "/salons/{salonId}",
    purpose: "メニューと料金、空き時間を見る",
    access: "public",
  },
  booking: {
    name: "予約",
    path: "/salons/{salonId}/book",
    purpose: "メニューと時間を選んで予約する",
    access: ["customer"],
  },
  login: {
    name: "ログイン",
    path: "/login",
    purpose: "ログインする",
    access: "public",
  },
  appointments: {
    name: "予約の一覧",
    path: "/appointments",
    purpose: "自分の予約を見る",
    access: ["customer"],
  },
  appointmentDetail: {
    name: "予約の詳細",
    path: "/appointments/{appointmentId}",
    purpose: "予約の内容を確かめ、取り消す",
    access: ["customer"],
  },
});

export type CustomerWebScreenId = keyof typeof customerWebScreens;
