import { mobileScreenListOf } from "../screen-list.ts";
import { type Role, prefixes } from "./roles.ts";

export const customerAppScreens = mobileScreenListOf<Role>(prefixes)({
  welcome: {
    name: "はじめに",
    purpose: "サービスの説明を読み、サロンを探し始める",
    access: ["guest"],
  },
  home: {
    name: "会員ホーム",
    purpose: "次の予約とお気に入りのサロンを見る",
    access: ["customer"],
  },
  salonSearch: {
    name: "サロンを探す",
    purpose: "現在地・日時・メニューでサロンを探す",
    access: "public",
  },
  salonDetail: {
    name: "サロンの詳細",
    purpose: "メニューと料金、空き時間、口コミを見る",
    access: "public",
    deepLink: "/public/salons/{salonId}", // サロンが共有したリンクから開く
  },
  booking: {
    name: "予約",
    purpose: "メニュー・担当者・時間を選んで予約する",
    access: ["customer"],
  },
  appointments: {
    name: "予約の一覧",
    purpose: "これからの予約と過去の予約を見る",
    access: ["customer"],
  },
  appointmentDetail: {
    name: "予約の詳細",
    purpose: "予約の内容を確かめ、日時の変更や取り消しをする",
    access: ["customer"],
    deepLink: "/customer/appointments/{appointmentId}", // 予約の確定や前日の通知から開く
  },
  reviewNew: {
    name: "口コミを書く",
    purpose: "来店したサロンの評価と感想を書く",
    access: ["customer"],
    deepLink: "/customer/appointments/{appointmentId}/review", // 来店後の通知から開く
  },
  favorites: {
    name: "お気に入り",
    purpose: "お気に入りのサロンを見る",
    access: ["customer"],
  },
  profile: {
    name: "会員情報",
    purpose: "会員情報を変える。ログアウトや退会をする",
    access: ["customer"],
  },
  signUp: {
    name: "会員登録",
    purpose: "名前と連絡先を入力して会員になる",
    access: ["guest"],
  },
  login: {
    name: "ログイン",
    purpose: "ログインする",
    access: ["guest"],
  },
  passwordReset: {
    name: "パスワードの再設定",
    purpose: "新しいパスワードを決める",
    access: ["guest"],
    deepLink: "/public/password-reset", // 再設定のメールから開く
  },
  notices: {
    name: "お知らせ",
    purpose: "サービスからのお知らせを読む",
    access: "public",
    deepLink: "/public/notices", // お知らせの通知から開く
  },
  contact: {
    name: "問い合わせ",
    purpose: "内容を書いて、運営に問い合わせる",
    access: "public",
  },
});

export type CustomerAppScreenId = keyof typeof customerAppScreens;
