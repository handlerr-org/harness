import { webScreenListOf } from "../screen-list.ts";
import { type Role, prefixes } from "./roles.ts";

// ログインなどの誰でも開ける画面も、この画面一覧のプレフィックスに含める。
export const orgWebScreens = webScreenListOf<Role>({ ...prefixes, public: "/org" })({
  schedule: {
    name: "予約表",
    path: "/org/schedule",
    purpose: "1 日の予約を担当者ごとに見る",
    access: ["staff", "owner"],
  },
  appointmentNew: {
    name: "予約の登録",
    path: "/org/appointments/new",
    purpose: "電話などで受けた予約を登録する",
    access: ["staff", "owner"],
  },
  appointmentDetail: {
    name: "予約の詳細",
    path: "/org/appointments/{appointmentId}",
    purpose: "予約の変更や取り消し、来店の記録をする",
    access: ["staff", "owner"],
  },
  customers: {
    name: "顧客の一覧",
    path: "/org/customers",
    purpose: "来店したことがある顧客を探す",
    access: ["staff", "owner"],
  },
  customerDetail: {
    name: "顧客の詳細",
    path: "/org/customers/{customerId}",
    purpose: "来店履歴を見て、メモを書く",
    access: ["staff", "owner"],
  },
  shifts: {
    name: "シフト",
    path: "/org/shifts",
    purpose: "スタッフの出勤日を見て、登録する",
    access: ["staff", "owner"],
  },
  salonPage: {
    name: "紹介ページの設定",
    path: "/org/salon-page",
    purpose: "写真と説明、アクセスを変える",
    access: ["owner"],
  },
  menus: {
    name: "メニューの設定",
    path: "/org/menus",
    purpose: "メニューと料金、かかる時間を変える",
    access: ["owner"],
  },
  businessHours: {
    name: "受付時間の設定",
    path: "/org/business-hours",
    purpose: "曜日ごとの受付時間と休みを変える",
    access: ["owner"],
  },
  reviews: {
    name: "口コミ",
    path: "/org/reviews",
    purpose: "口コミを読み、返信する",
    access: ["owner"],
  },
  sales: {
    name: "売上",
    path: "/org/sales",
    purpose: "期間・担当者・メニューごとの売上を見る",
    access: ["owner"],
  },
  members: {
    name: "スタッフの管理",
    path: "/org/members",
    purpose: "スタッフの招待、権限の変更、削除をする",
    access: ["owner"],
  },
  plan: {
    name: "契約プラン",
    path: "/org/plan",
    purpose: "今のプランを確かめ、変更や解約をする",
    access: ["owner"],
  },
  billing: {
    name: "請求と支払い",
    path: "/org/billing",
    purpose: "請求書を見て、支払い方法を変える",
    access: ["owner"],
  },
  application: {
    name: "利用の申し込み",
    path: "/org/apply",
    purpose: "サロンの情報を入力して、利用を申し込む",
    access: "public",
  },
  login: {
    name: "ログイン",
    path: "/org/login",
    purpose: "ログインする",
    access: "public",
  },
  passwordReset: {
    name: "パスワードの再設定",
    path: "/org/password-reset",
    purpose: "新しいパスワードを決める",
    access: "public",
  },
  notices: {
    name: "お知らせ",
    path: "/org/notices",
    purpose: "サービスからのお知らせを読む",
    access: ["staff", "owner"],
  },
  contact: {
    name: "問い合わせ",
    path: "/org/contact",
    purpose: "内容を書いて、運営に問い合わせる",
    access: ["staff", "owner"],
  },
});

export type OrgWebScreenId = keyof typeof orgWebScreens;
