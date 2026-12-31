import { webScreenListOf } from "../screen-list.ts";
import type { Role } from "./roles.ts";

export const adminWebScreens = webScreenListOf<Role>()({
  login: {
    name: "ログイン",
    path: "/login",
    purpose: "ログインする",
    access: "public",
  },
  salons: {
    name: "サロンの一覧",
    path: "/salons",
    purpose: "審査待ちや利用中のサロンを探す",
    access: ["operator"],
  },
  salonDetail: {
    name: "サロンの詳細",
    path: "/salons/{salonId}",
    purpose: "サロンの情報を確かめ、承認や停止をする",
    access: ["operator"],
  },
});

export type AdminWebScreenId = keyof typeof adminWebScreens;
