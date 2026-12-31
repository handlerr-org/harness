import type { UnusedApi, UseCaseApis } from "../use-case-apis.ts";
import type { ApiId } from "./apis.ts";
import type { UseCaseId } from "./use-cases.ts";

export const useCaseApis = {
  findOpenSlot: ["listMenus", "listOpenSlots"],
  signIn: [], // 外部の認証サービスを使う
  bookAppointment: ["listMenus", "listOpenSlots", "createAppointment"],
  cancelAppointment: ["listMyAppointments", "cancelAppointment"],
  checkSchedule: ["listAppointments"],
  changeBusinessHours: ["updateBusinessHours"],
  remindAppointment: [], // 定期実行なので API は使わない
} as const satisfies UseCaseApis<UseCaseId, ApiId>;

// 使われていない API があると、コンパイルエラーになる
true satisfies [UnusedApi<ApiId, typeof useCaseApis>] extends [never] ? true : never;
