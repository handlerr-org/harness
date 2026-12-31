import type { UseCaseList } from "../use-case-list.ts";
import type { Actor } from "./roles.ts";

export const useCases = {
  signIn: {
    name: "ログインする",
    actors: ["applicant", "approver"],
    outcome: "自分の役割で使える画面が開いている",
  },
  submitExpense: {
    name: "経費を申請する",
    actors: ["applicant"],
    outcome: "申請が承認待ちになっている",
  },
  approveExpense: {
    name: "申請を承認する",
    actors: ["approver"],
    outcome: "申請が承認済みになっている",
  },
  remindApproval: {
    name: "承認待ちの申請を催促する",
    actors: ["system"],
    outcome: "承認者に催促の通知が届いている",
  },
} as const satisfies UseCaseList<Actor>;

export type UseCaseId = keyof typeof useCases;
