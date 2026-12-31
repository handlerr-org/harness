import { mobileScreenListOf } from "../screen-list.ts";
import type { Role } from "./roles.ts";

export const mobileScreens = mobileScreenListOf<Role>()({
  login: {
    name: "ログイン",
    purpose: "ログインする",
    access: "public",
  },
  receiptCamera: {
    name: "領収書の撮影",
    purpose: "領収書を撮影して、申請に添付する",
    access: ["applicant"],
  },
  expenseDetail: {
    name: "申請の詳細",
    purpose: "申請の内容を確かめ、承認者は承認する",
    access: ["applicant", "approver"],
    deepLink: "/expenses/{expenseId}", // 承認依頼の通知から開く
  },
});

export type MobileScreenId = keyof typeof mobileScreens;
