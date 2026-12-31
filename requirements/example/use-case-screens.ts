import type { UnusedScreen, UseCaseScreens } from "../use-case-screens.ts";
import type { MobileScreenId } from "./mobile-screens.ts";
import type { UseCaseId } from "./use-cases.ts";
import type { WebScreenId } from "./web-screens.ts";

export const webLinks = {
  signIn: ["login"],
  submitExpense: ["expenseNew"],
  approveExpense: ["expenseDetail"],
  remindApproval: [], // 自動で動くので画面はない
} as const satisfies UseCaseScreens<UseCaseId, WebScreenId>;

export const mobileLinks = {
  signIn: ["login"],
  submitExpense: ["receiptCamera"],
  approveExpense: ["expenseDetail"],
  remindApproval: [],
} as const satisfies UseCaseScreens<UseCaseId, MobileScreenId>;

// 使われていない画面があると、コンパイルエラーになる
true satisfies [UnusedScreen<WebScreenId, typeof webLinks>] extends [never] ? true : never;
true satisfies [UnusedScreen<MobileScreenId, typeof mobileLinks>] extends [never] ? true : never;
