import type { UnusedApi, UseCaseApis } from "../use-case-apis.ts";
import type { ApiId } from "./apis.ts";
import type { UseCaseId } from "./use-cases.ts";

export const useCaseApis = {
  // サービスとサロンを探す
  learnService: [], // 決まった内容を表示するだけなので API は使わない
  findSalon: ["listSalons", "getSalon", "listOpenSlots", "listSalonReviews"],
  saveFavorite: ["listFavorites", "addFavorite", "removeFavorite"],

  // 会員とログイン
  signUp: ["createMe"],
  signIn: [], // 外部の認証サービスを使う
  resetPassword: [], // 外部の認証サービスを使う
  signOut: [], // 外部の認証サービスを使う
  editProfile: ["getMe", "updateMe"],
  deleteAccount: ["deleteMe"],

  // 予約
  bookAppointment: ["getSalon", "listOpenSlots", "createAppointment"],
  continueBooking: ["getSalon", "listOpenSlots", "createMe"],
  viewNextAppointment: ["listMyAppointments", "listFavorites"],
  rescheduleAppointment: ["getMyAppointment", "listOpenSlots", "updateMyAppointment"],
  cancelAppointment: ["listMyAppointments", "getMyAppointment", "cancelMyAppointment"],
  viewHistory: ["listMyAppointments"],
  confirmAppointment: [], // サーバーの中で送る
  remindAppointment: [], // 定期実行なので API は使わない
  checkSchedule: ["listOrgAppointments"],
  bookByPhone: ["listOrgAppointments", "createOrgAppointment"],
  changeCustomerAppointment: ["getOrgAppointment", "updateOrgAppointment", "cancelOrgAppointment"],

  // 来店と顧客
  recordVisit: ["getOrgAppointment", "recordVisit"],
  viewCustomer: ["listCustomers", "getCustomer"],
  writeCustomerNote: ["getCustomer", "updateCustomerNote"],

  // 口コミ
  writeReview: ["createReview"],
  replyReview: ["listOrgReviews", "replyReview"],
  hideReview: ["listAllReviews", "hideReview"],

  // 店舗の運営
  editSalonPage: ["getOrgSalon", "updateOrgSalon"],
  changeMenu: ["listMenus", "updateMenus"],
  changeBusinessHours: ["getBusinessHours", "updateBusinessHours"],
  viewSales: ["getSales"],

  // スタッフ
  changeShift: ["listShifts", "updateShifts"],
  inviteStaff: ["listMembers", "inviteMember"],
  changeStaffRole: ["listMembers", "updateMember"],
  removeStaff: ["listMembers", "removeMember"],

  // 契約と請求
  applyForService: ["applyForService"],
  reviewApplication: ["listAllSalons", "getAnySalon", "approveSalon", "rejectSalon"],
  changePlan: ["getContract", "updateContract"],
  changePaymentMethod: ["updatePaymentMethod"],
  viewInvoice: ["listInvoices"],
  cancelContract: ["getContract", "cancelContract"],
  chargeMonthlyFee: [], // 定期実行なので API は使わない
  notifyPaymentFailure: [], // サーバーの中で送る
  managePlans: ["listPlans", "updatePlan"],

  // お知らせと問い合わせ
  readNotice: ["listNotices"],
  postNotice: ["listAllNotices", "createNotice"],
  sendInquiry: ["createInquiry"],
  answerInquiry: ["listInquiries", "getInquiry", "answerInquiry"],

  // サービスの運営
  viewServiceStatus: ["getServiceStatus"],
  suspendSalon: ["listAllSalons", "getAnySalon", "suspendSalon"],
  resumeSalon: ["listAllSalons", "getAnySalon", "resumeSalon"],
  manageOperators: ["listOperators", "addOperator", "removeOperator"],
  viewAuditLog: ["listAuditLogs"],
} as const satisfies UseCaseApis<UseCaseId, ApiId>;

// 使われていない API があると、コンパイルエラーになる
true satisfies [UnusedApi<ApiId, typeof useCaseApis>] extends [never] ? true : never;
