import type { UnusedApi, UseCaseApis } from "../use-case-apis.ts";
import type { ApiId } from "./apis.ts";
import type { UseCaseId } from "./use-cases.ts";

export const useCaseApis = {
  // 顧客向け（toC）: ログイン前
  learnService: [], // 決まった内容を表示するだけなので API は使わない
  signUp: ["createMe"],
  continueBooking: ["getSalon", "listOpenSlots", "createMe"],

  // 顧客向け（toC）: ログイン前と後の両方
  findSalon: ["listSalons", "getSalon", "listOpenSlots", "listSalonReviews"],

  // 顧客向け（toC）: ログイン後
  viewNextAppointment: ["listMyAppointments", "listFavorites"],
  saveFavorite: ["listFavorites", "addFavorite", "removeFavorite"],
  bookAppointment: ["getSalon", "listOpenSlots", "createAppointment"],
  rescheduleAppointment: ["getMyAppointment", "listOpenSlots", "updateMyAppointment"],
  cancelAppointment: ["listMyAppointments", "getMyAppointment", "cancelMyAppointment"],
  viewHistory: ["listMyAppointments"],
  writeReview: ["createReview"],
  editProfile: ["getMe", "updateMe"],
  deleteAccount: ["deleteMe"],
  signOut: [], // 外部の認証サービスを使う
  confirmAppointment: [], // サーバーの中で送る
  remindAppointment: [], // 定期実行なので API は使わない

  // サロン向け（Org）: 日々の業務
  checkSchedule: ["listOrgAppointments"],
  bookByPhone: ["listOrgAppointments", "createOrgAppointment"],
  changeCustomerAppointment: ["getOrgAppointment", "updateOrgAppointment", "cancelOrgAppointment"],
  recordVisit: ["getOrgAppointment", "recordVisit"],
  viewCustomer: ["listCustomers", "getCustomer"],
  writeCustomerNote: ["getCustomer", "updateCustomerNote"],
  changeShift: ["listShifts", "updateShifts"],

  // サロン向け（Org）: 店舗の運営
  editSalonPage: ["getOrgSalon", "updateOrgSalon"],
  changeMenu: ["listMenus", "updateMenus"],
  changeBusinessHours: ["getBusinessHours", "updateBusinessHours"],
  replyReview: ["listOrgReviews", "replyReview"],
  viewSales: ["getSales"],
  inviteStaff: ["listMembers", "inviteMember"],
  changeStaffRole: ["listMembers", "updateMember"],
  removeStaff: ["listMembers", "removeMember"],

  // サロン向け（Org）: 契約
  applyForService: ["applyForService"],
  changePlan: ["getContract", "updateContract"],
  changePaymentMethod: ["updatePaymentMethod"],
  viewInvoice: ["listInvoices"],
  cancelContract: ["getContract", "cancelContract"],
  chargeMonthlyFee: [], // 定期実行なので API は使わない
  notifyPaymentFailure: [], // サーバーの中で送る

  // 運営向け（Admin）
  viewServiceStatus: ["getServiceStatus"],
  reviewApplication: ["listAllSalons", "getAnySalon", "approveSalon", "rejectSalon"],
  suspendSalon: ["listAllSalons", "getAnySalon", "suspendSalon"],
  resumeSalon: ["listAllSalons", "getAnySalon", "resumeSalon"],
  hideReview: ["listAllReviews", "hideReview"],
  answerInquiry: ["listInquiries", "getInquiry", "answerInquiry"],
  postNotice: ["listAllNotices", "createNotice"],
  managePlans: ["listPlans", "updatePlan"],
  manageOperators: ["listOperators", "addOperator", "removeOperator"],
  viewAuditLog: ["listAuditLogs"],

  // 共通
  signIn: [], // 外部の認証サービスを使う
  resetPassword: [], // 外部の認証サービスを使う
  readNotice: ["listNotices"],
  sendInquiry: ["createInquiry"],
} as const satisfies UseCaseApis<UseCaseId, ApiId>;

// 使われていない API があると、コンパイルエラーになる
true satisfies [UnusedApi<ApiId, typeof useCaseApis>] extends [never] ? true : never;
