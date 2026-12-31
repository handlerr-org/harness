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
  learnService: ["top"],
  signUp: ["signUp"],
  continueBooking: ["salonDetail", "login", "signUp"],
  findSalon: ["salonSearch", "salonDetail", "memberSalonSearch", "memberSalonDetail"],
  viewNextAppointment: ["home"],
  saveFavorite: ["memberSalonDetail", "favorites"],
  bookAppointment: ["memberSalonDetail", "booking"],
  rescheduleAppointment: ["appointmentDetail"],
  cancelAppointment: ["appointments", "appointmentDetail"],
  viewHistory: ["appointments"],
  writeReview: ["reviewNew"],
  editProfile: ["profile"],
  deleteAccount: ["profile"],
  signOut: ["profile"],
  signIn: ["login"],
  resetPassword: ["passwordReset"],
  readNotice: ["notices", "memberNotices"],
  sendInquiry: ["contact", "memberContact"],
} as const satisfies UseCaseScreens<UseCaseId, CustomerWebScreenId>;

export const customerAppLinks = {
  learnService: ["welcome"],
  signUp: ["signUp"],
  continueBooking: ["salonDetail", "login", "signUp"],
  findSalon: ["salonSearch", "salonDetail"],
  viewNextAppointment: ["home"],
  saveFavorite: ["salonDetail", "favorites"],
  bookAppointment: ["salonDetail", "booking"],
  rescheduleAppointment: ["appointmentDetail"],
  cancelAppointment: ["home", "appointmentDetail"],
  viewHistory: ["appointments"],
  writeReview: ["reviewNew"],
  editProfile: ["profile"],
  deleteAccount: ["profile"],
  signOut: ["profile"],
  signIn: ["login"],
  resetPassword: ["passwordReset"],
  readNotice: ["notices"],
  sendInquiry: ["contact"],
} as const satisfies UseCaseScreens<UseCaseId, CustomerAppScreenId>;

export const orgWebLinks = {
  checkSchedule: ["schedule"],
  bookByPhone: ["schedule", "appointmentNew"],
  changeCustomerAppointment: ["appointmentDetail"],
  recordVisit: ["appointmentDetail"],
  viewCustomer: ["customers", "customerDetail"],
  writeCustomerNote: ["customerDetail"],
  changeShift: ["shifts"],
  editSalonPage: ["salonPage"],
  changeMenu: ["menus"],
  changeBusinessHours: ["businessHours"],
  replyReview: ["reviews"],
  viewSales: ["sales"],
  inviteStaff: ["members"],
  changeStaffRole: ["members"],
  removeStaff: ["members"],
  applyForService: ["application"],
  changePlan: ["plan"],
  changePaymentMethod: ["billing"],
  viewInvoice: ["billing"],
  cancelContract: ["plan"],
  signIn: ["login"],
  resetPassword: ["passwordReset"],
  readNotice: ["notices"],
  sendInquiry: ["contact"],
} as const satisfies UseCaseScreens<UseCaseId, OrgWebScreenId>;

export const adminWebLinks = {
  viewServiceStatus: ["dashboard"],
  reviewApplication: ["salons", "salonDetail"],
  suspendSalon: ["salons", "salonDetail"],
  resumeSalon: ["salons", "salonDetail"],
  hideReview: ["reviews"],
  answerInquiry: ["inquiries", "inquiryDetail"],
  postNotice: ["notices"],
  managePlans: ["plans"],
  manageOperators: ["operators"],
  viewAuditLog: ["auditLogs"],
  signIn: ["login"],
  resetPassword: ["passwordReset"],
} as const satisfies UseCaseScreens<UseCaseId, AdminWebScreenId>;

export const withoutScreen = {
  confirmAppointment: "予約が変わったときに自動で送る",
  remindAppointment: "決まった時刻に自動で動く",
  chargeMonthlyFee: "決まった日に自動で動く",
  notifyPaymentFailure: "支払いに失敗したときに自動で送る",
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
