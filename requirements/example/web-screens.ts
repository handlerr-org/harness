import { webScreenListOf } from "../screen-list.ts";
import type { Role } from "./roles.ts";

export const webScreens = webScreenListOf<Role>()({
  login: {
    name: "ログイン",
    path: "/login",
    purpose: "ログインする",
    access: "public",
  },
  expenseNew: {
    name: "経費申請",
    path: "/expenses/new",
    purpose: "経費を入力して申請する",
    access: ["applicant"],
  },
  expenseDetail: {
    name: "申請の詳細",
    path: "/expenses/{expenseId}",
    purpose: "申請の内容を確かめ、承認者は承認する",
    access: ["applicant", "approver"],
  },
});

export type WebScreenId = keyof typeof webScreens;
