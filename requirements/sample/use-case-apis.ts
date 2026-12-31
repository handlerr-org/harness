import type { UnusedApi, UseCaseApis } from "../use-case-apis.ts";
import type { ApiId } from "./apis.ts";
import type { UseCaseId } from "./use-cases.ts";

export const useCaseApis = {
  findSalon: ["listSalons", "getSalon", "listOpenSlots"],
  bookAppointment: ["getSalon", "listOpenSlots", "createAppointment"],
  cancelAppointment: ["listMyAppointments", "cancelAppointment"],
  remindAppointment: [], // 定期実行なので API は使わない
  applyForService: ["applyForService"],
  checkSchedule: ["listOrgAppointments"],
  changeMenu: ["getSalon", "updateMenus"],
  changeBusinessHours: ["getSalon", "updateBusinessHours"],
  inviteStaff: ["listMembers", "inviteMember"],
  changePlan: ["updatePlan"],
  reviewApplication: ["listAllSalons", "approveSalon", "rejectSalon"],
  suspendSalon: ["listAllSalons", "suspendSalon"],
  signIn: [], // 外部の認証サービスを使う
} as const satisfies UseCaseApis<UseCaseId, ApiId>;

// 使われていない API があると、コンパイルエラーになる
true satisfies [UnusedApi<ApiId, typeof useCaseApis>] extends [never] ? true : never;
