import type { UnusedApi, UseCaseApis } from "../use-case-apis.ts";
import type { ApiId } from "./apis.ts";
import type { UseCaseId } from "./use-cases.ts";

export const useCaseApis = {
  signIn: [], // 外部の認証サービスを使う
  submitExpense: ["createExpense"],
  approveExpense: ["listExpenses", "approveExpense"],
  remindApproval: [], // 定期実行なので API は使わない
} as const satisfies UseCaseApis<UseCaseId, ApiId>;

// 使われていない API があると、コンパイルエラーになる
true satisfies [UnusedApi<ApiId, typeof useCaseApis>] extends [never] ? true : never;
