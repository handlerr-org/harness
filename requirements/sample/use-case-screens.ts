import type {
  UnlinkedUseCase,
  UnusedScreen,
  UseCaseScreens,
  UseCasesWithoutScreen,
} from "../use-case-screens.ts";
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
} as const satisfies UseCaseScreens<UseCaseId, CustomerWebScreenId>;

export const customerAppLinks = {
  findSalon: ["home", "salonDetail"],
  bookAppointment: ["salonDetail", "booking"],
  cancelAppointment: ["home", "appointmentDetail"],
  signIn: ["login"],
} as const satisfies UseCaseScreens<UseCaseId, CustomerAppScreenId>;

export const orgWebLinks = {
  applyForService: ["application"],
  checkSchedule: ["schedule"],
  changeMenu: ["menus"],
  changeBusinessHours: ["businessHours"],
  inviteStaff: ["members"],
  changePlan: ["plan"],
  signIn: ["login"],
} as const satisfies UseCaseScreens<UseCaseId, OrgWebScreenId>;

export const adminWebLinks = {
  reviewApplication: ["salons", "salonDetail"],
  suspendSalon: ["salons", "salonDetail"],
  signIn: ["login"],
} as const satisfies UseCaseScreens<UseCaseId, AdminWebScreenId>;

export const withoutScreen = {
  remindAppointment: "決まった時刻に自動で動く",
} as const satisfies UseCasesWithoutScreen<UseCaseId>;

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

// 画面がないのに、withoutScreen に理由を書いていないユースケースがあると、コンパイルエラーになる
type AllLinks =
  | typeof customerWebLinks
  | typeof customerAppLinks
  | typeof orgWebLinks
  | typeof adminWebLinks
  | typeof withoutScreen;
true satisfies [UnlinkedUseCase<UseCaseId, AllLinks>] extends [never] ? true : never;
