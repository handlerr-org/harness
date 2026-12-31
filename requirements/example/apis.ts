import { apiListOf } from "../api-list.ts";
import type { Role } from "./roles.ts";

export const apis = apiListOf<Role>()({
  createExpense: {
    method: "POST",
    path: "/expenses",
    summary: "経費を申請する",
    access: ["applicant"],
  },
  listExpenses: {
    method: "GET",
    path: "/expenses",
    summary: "申請を一覧で取得する",
    access: ["applicant", "approver"],
  },
  approveExpense: {
    method: "POST",
    path: "/expenses/{expenseId}/approve",
    summary: "申請を承認する",
    access: ["approver"],
  },
});

export type ApiId = keyof typeof apis;
