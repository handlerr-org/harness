import type { UnusedScreen, UseCaseScreens } from "../use-case-screens.ts";
import type { AdminWebScreenId } from "./admin-web-screens.ts";
import type { CustomerAppScreenId } from "./customer-app-screens.ts";
import type { CustomerWebScreenId } from "./customer-web-screens.ts";
import type { UseCaseId } from "./use-cases.ts";

export const customerWebLinks = {
  findOpenSlot: ["home", "booking"],
  signIn: ["login"],
  bookAppointment: ["booking"],
  cancelAppointment: ["appointments", "appointmentDetail"],
  checkSchedule: [], // 管理画面で行う
  changeBusinessHours: [], // 管理画面で行う
  remindAppointment: [], // 自動で動く
} as const satisfies UseCaseScreens<UseCaseId, CustomerWebScreenId>;

export const customerAppLinks = {
  findOpenSlot: ["home", "booking"],
  signIn: ["login"],
  bookAppointment: ["booking"],
  cancelAppointment: ["home", "appointmentDetail"],
  checkSchedule: [], // 管理画面で行う
  changeBusinessHours: [], // 管理画面で行う
  remindAppointment: [], // 自動で動く
} as const satisfies UseCaseScreens<UseCaseId, CustomerAppScreenId>;

export const adminWebLinks = {
  findOpenSlot: [], // 顧客向けの画面で行う
  signIn: ["login"],
  bookAppointment: [], // 顧客向けの画面で行う
  cancelAppointment: [], // 顧客向けの画面で行う
  checkSchedule: ["schedule"],
  changeBusinessHours: ["businessHours"],
  remindAppointment: [], // 自動で動く
} as const satisfies UseCaseScreens<UseCaseId, AdminWebScreenId>;

// 使われていない画面があると、コンパイルエラーになる
true satisfies [UnusedScreen<CustomerWebScreenId, typeof customerWebLinks>] extends [never]
  ? true
  : never;
true satisfies [UnusedScreen<CustomerAppScreenId, typeof customerAppLinks>] extends [never]
  ? true
  : never;
true satisfies [UnusedScreen<AdminWebScreenId, typeof adminWebLinks>] extends [never]
  ? true
  : never;
