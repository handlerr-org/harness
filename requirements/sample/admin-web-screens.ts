import { webScreenListOf } from "../screen-list.ts";
import { type Role, prefixes } from "./roles.ts";

// ログインなどの誰でも開ける画面も、この画面一覧のプレフィックスに含める。
export const adminWebScreens = webScreenListOf<Role>({ ...prefixes, public: "/admin" })({
  dashboard: {
    name: "利用状況",
    path: "/admin",
    purpose: "契約数・予約数・解約数の動きを見る",
    access: ["operator"],
  },
  salons: {
    name: "サロンの一覧",
    path: "/admin/salons",
    purpose: "審査待ちや利用中、停止中のサロンを探す",
    access: ["operator"],
  },
  salonDetail: {
    name: "サロンの詳細",
    path: "/admin/salons/{salonId}",
    purpose: "サロンの情報を確かめ、承認・停止・再開をする",
    access: ["operator"],
  },
  reviews: {
    name: "口コミの管理",
    path: "/admin/reviews",
    purpose: "通報された口コミを確かめ、非表示にする",
    access: ["operator"],
  },
  inquiries: {
    name: "問い合わせの一覧",
    path: "/admin/inquiries",
    purpose: "未対応の問い合わせを探す",
    access: ["operator"],
  },
  inquiryDetail: {
    name: "問い合わせの詳細",
    path: "/admin/inquiries/{inquiryId}",
    purpose: "内容を読んで回答する",
    access: ["operator"],
  },
  notices: {
    name: "お知らせの配信",
    path: "/admin/notices",
    purpose: "相手と期間を決めて、お知らせを配信する",
    access: ["operator"],
  },
  plans: {
    name: "料金プランの設定",
    path: "/admin/plans",
    purpose: "プランの料金と使える機能を変える",
    access: ["operator"],
  },
  operators: {
    name: "運営メンバー",
    path: "/admin/operators",
    purpose: "運営メンバーを追加・削除する",
    access: ["operator"],
  },
  auditLogs: {
    name: "操作の記録",
    path: "/admin/audit-logs",
    purpose: "人と期間で、操作の記録を探す",
    access: ["operator"],
  },
  login: {
    name: "ログイン",
    path: "/admin/login",
    purpose: "ログインする",
    access: "public",
  },
  passwordReset: {
    name: "パスワードの再設定",
    path: "/admin/password-reset",
    purpose: "新しいパスワードを決める",
    access: "public",
  },
});

export type AdminWebScreenId = keyof typeof adminWebScreens;
