import { webScreenListOf } from "../screen-list.ts";
import type { Role } from "./roles.ts";

export const customerWebScreens = webScreenListOf<Role>()({
  top: {
    name: "トップ",
    path: "/",
    purpose: "サービスの説明を読み、サロンを探し始める",
    access: ["guest"],
  },
  home: {
    name: "会員ホーム",
    path: "/home",
    purpose: "次の予約とお気に入りのサロンを見る",
    access: ["customer"],
  },
  salonSearch: {
    name: "サロンを探す",
    path: "/salons",
    purpose: "地域・日時・メニューでサロンを探す",
    access: "public",
  },
  salonDetail: {
    name: "サロンの詳細",
    path: "/salons/{salonId}",
    purpose: "メニューと料金、空き時間、口コミを見る",
    access: "public",
  },
  booking: {
    name: "予約",
    path: "/salons/{salonId}/book",
    purpose: "メニュー・担当者・時間を選んで予約する",
    access: ["customer"],
  },
  appointments: {
    name: "予約の一覧",
    path: "/appointments",
    purpose: "これからの予約と過去の予約を見る",
    access: ["customer"],
  },
  appointmentDetail: {
    name: "予約の詳細",
    path: "/appointments/{appointmentId}",
    purpose: "予約の内容を確かめ、日時の変更や取り消しをする",
    access: ["customer"],
  },
  reviewNew: {
    name: "口コミを書く",
    path: "/appointments/{appointmentId}/review",
    purpose: "来店したサロンの評価と感想を書く",
    access: ["customer"],
  },
  favorites: {
    name: "お気に入り",
    path: "/favorites",
    purpose: "お気に入りのサロンを見る",
    access: ["customer"],
  },
  profile: {
    name: "会員情報",
    path: "/profile",
    purpose: "会員情報を変える。ログアウトや退会をする",
    access: ["customer"],
  },
  signUp: {
    name: "会員登録",
    path: "/sign-up",
    purpose: "名前と連絡先を入力して会員になる",
    access: ["guest"],
  },
  login: {
    name: "ログイン",
    path: "/login",
    purpose: "ログインする",
    access: ["guest"],
  },
  passwordReset: {
    name: "パスワードの再設定",
    path: "/password-reset",
    purpose: "新しいパスワードを決める",
    access: ["guest"],
  },
  notices: {
    name: "お知らせ",
    path: "/notices",
    purpose: "サービスからのお知らせを読む",
    access: "public",
  },
  contact: {
    name: "問い合わせ",
    path: "/contact",
    purpose: "内容を書いて、運営に問い合わせる",
    access: "public",
  },
});

export type CustomerWebScreenId = keyof typeof customerWebScreens;
