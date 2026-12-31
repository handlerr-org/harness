import type { UnusedScreen, UseCaseScreens } from "../use-case-screens.ts";
import type { AdminWebScreenId } from "./admin-web-screens.ts";
import type { CustomerAppScreenId } from "./customer-app-screens.ts";
import type { CustomerWebScreenId } from "./customer-web-screens.ts";
import type { OrgWebScreenId } from "./org-web-screens.ts";
import type { UseCaseId } from "./use-cases.ts";

export const customerWebLinks = {
  findSalon: ["salonSearch", "salonDetail"],
  bookAppointment: ["salonDetail", "booking"],
  cancelAppointment: ["appointments", "appointmentDetail"],
  signIn: ["login"],

  // ほかの画面で行うか、自動で動く
  remindAppointment: [],
  applyForService: [],
  checkSchedule: [],
  changeMenu: [],
  changeBusinessHours: [],
  inviteStaff: [],
  changePlan: [],
  reviewApplication: [],
  suspendSalon: [],
} as const satisfies UseCaseScreens<UseCaseId, CustomerWebScreenId>;

export const customerAppLinks = {
  findSalon: ["home", "salonDetail"],
  bookAppointment: ["salonDetail", "booking"],
  cancelAppointment: ["home", "appointmentDetail"],
  signIn: ["login"],

  // ほかの画面で行うか、自動で動く
  remindAppointment: [],
  applyForService: [],
  checkSchedule: [],
  changeMenu: [],
  changeBusinessHours: [],
  inviteStaff: [],
  changePlan: [],
  reviewApplication: [],
  suspendSalon: [],
} as const satisfies UseCaseScreens<UseCaseId, CustomerAppScreenId>;

export const orgWebLinks = {
  applyForService: ["application"],
  checkSchedule: ["schedule"],
  changeMenu: ["menus"],
  changeBusinessHours: ["businessHours"],
  inviteStaff: ["members"],
  changePlan: ["plan"],
  signIn: ["login"],

  // ほかの画面で行うか、自動で動く
  findSalon: [],
  bookAppointment: [],
  cancelAppointment: [],
  remindAppointment: [],
  reviewApplication: [],
  suspendSalon: [],
} as const satisfies UseCaseScreens<UseCaseId, OrgWebScreenId>;

export const adminWebLinks = {
  reviewApplication: ["salons", "salonDetail"],
  suspendSalon: ["salons", "salonDetail"],
  signIn: ["login"],

  // ほかの画面で行うか、自動で動く
  findSalon: [],
  bookAppointment: [],
  cancelAppointment: [],
  remindAppointment: [],
  applyForService: [],
  checkSchedule: [],
  changeMenu: [],
  changeBusinessHours: [],
  inviteStaff: [],
  changePlan: [],
} as const satisfies UseCaseScreens<UseCaseId, AdminWebScreenId>;

// 使われていない画面があると、コンパイルエラーになる
true satisfies [UnusedScreen<CustomerWebScreenId, typeof customerWebLinks>] extends [never]
  ? true
  : never;
true satisfies [UnusedScreen<CustomerAppScreenId, typeof customerAppLinks>] extends [never]
  ? true
  : never;
true satisfies [UnusedScreen<OrgWebScreenId, typeof orgWebLinks>] extends [never] ? true : never;
true satisfies [UnusedScreen<AdminWebScreenId, typeof adminWebLinks>] extends [never]
  ? true
  : never;
