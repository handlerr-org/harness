import type { UseCaseGroups, UseCaseList } from "../use-case-list.ts";
import type { Actor } from "./roles.ts";

export const useCaseGroups = {
  discover: "サービスとサロンを探す",
  account: "会員とログイン",
  booking: "予約",
  visit: "来店と顧客",
  review: "口コミ",
  salon: "店舗の運営",
  staff: "スタッフ",
  contract: "契約と請求",
  support: "お知らせと問い合わせ",
  operation: "サービスの運営",
} as const satisfies UseCaseGroups<string>;

export const useCases = {
  learnService: {
    name: "サービスの内容を知る",
    group: "discover",
    actors: ["guest"],
    outcome: "何ができるサービスかが分かり、サロンを探し始めている",
  },
  findSalon: {
    name: "サロンと空き時間を探す",
    group: "discover",
    actors: ["guest", "customer"],
    outcome: "行きたいサロンとメニュー、予約できる時間が分かっている",
  },
  saveFavorite: {
    name: "サロンをお気に入りに入れる",
    group: "discover",
    actors: ["customer"],
    outcome: "お気に入りの一覧から、そのサロンをすぐ開けるようになっている",
  },

  signUp: {
    name: "会員登録する",
    group: "account",
    actors: ["guest"],
    outcome: "会員になり、予約できるようになっている",
  },
  signIn: {
    name: "ログインする",
    group: "account",
    actors: ["guest", "staff", "owner", "operator"],
    outcome: "自分の役割で使える画面が開いている",
  },
  resetPassword: {
    name: "パスワードを再設定する",
    group: "account",
    actors: ["guest", "staff", "owner", "operator"],
    outcome: "新しいパスワードでログインできるようになっている",
  },
  signOut: {
    name: "ログアウトする",
    group: "account",
    actors: ["customer"],
    outcome: "ログイン前の状態に戻り、会員の情報が見えなくなっている",
  },
  editProfile: {
    name: "会員情報を変える",
    group: "account",
    actors: ["customer"],
    outcome: "次の予約から、変えた情報がサロンに伝わるようになっている",
  },
  deleteAccount: {
    name: "退会する",
    group: "account",
    actors: ["customer"],
    outcome: "ログインできなくなり、個人情報が消えている",
  },

  bookAppointment: {
    name: "予約する",
    group: "booking",
    actors: ["customer"],
    outcome: "予約が確定し、その時間をほかの人が予約できなくなっている",
  },
  continueBooking: {
    name: "予約の途中でログインして続ける",
    group: "booking",
    actors: ["guest"],
    outcome: "選んだメニューと時間のまま、予約の手続きに戻っている",
  },
  viewNextAppointment: {
    name: "次の予約を確かめる",
    group: "booking",
    actors: ["customer"],
    outcome: "次に行く日時とサロンが分かっている",
  },
  rescheduleAppointment: {
    name: "予約の日時を変える",
    group: "booking",
    actors: ["customer"],
    outcome: "新しい日時で予約が確定し、元の時間が空いている",
  },
  cancelAppointment: {
    name: "予約を取り消す",
    group: "booking",
    actors: ["customer"],
    outcome: "予約がなくなり、その時間をほかの人が予約できるようになっている",
  },
  viewHistory: {
    name: "過去の予約を見る",
    group: "booking",
    actors: ["customer"],
    outcome: "いつ、どのサロンで何を受けたかが分かっている",
  },
  confirmAppointment: {
    name: "予約の確定や変更を知らせる",
    group: "booking",
    actors: ["system"],
    outcome: "顧客とサロンに、予約の内容が届いている",
  },
  remindAppointment: {
    name: "前日に予約を知らせる",
    group: "booking",
    actors: ["system"],
    outcome: "翌日に予約がある顧客に通知が届いている",
  },
  checkSchedule: {
    name: "1 日の予約を確かめる",
    group: "booking",
    actors: ["staff", "owner"],
    outcome: "その日に来る人と、メニュー、担当者が分かっている",
  },
  bookByPhone: {
    name: "電話で受けた予約を登録する",
    group: "booking",
    actors: ["staff", "owner"],
    outcome: "登録した時間を、ほかの人が予約できなくなっている",
  },
  changeCustomerAppointment: {
    name: "顧客の予約を変更・取り消しする",
    group: "booking",
    actors: ["staff", "owner"],
    outcome: "変更した内容が顧客に伝わっている",
  },

  recordVisit: {
    name: "来店や無断キャンセルを記録する",
    group: "visit",
    actors: ["staff", "owner"],
    outcome: "来店の結果が、顧客の履歴と売上に反映されている",
  },
  viewCustomer: {
    name: "顧客の来店履歴を見る",
    group: "visit",
    actors: ["staff", "owner"],
    outcome: "接客の前に、前回の内容と注意することが分かっている",
  },
  writeCustomerNote: {
    name: "顧客のメモを書く",
    group: "visit",
    actors: ["staff", "owner"],
    outcome: "次に担当する人が、メモを読めるようになっている",
  },

  writeReview: {
    name: "口コミを書く",
    group: "review",
    actors: ["customer"],
    outcome: "来店したサロンのページに口コミが載っている",
  },
  replyReview: {
    name: "口コミに返信する",
    group: "review",
    actors: ["owner"],
    outcome: "返信が、口コミと一緒に顧客向けのページに出ている",
  },
  hideReview: {
    name: "不適切な口コミを非表示にする",
    group: "review",
    actors: ["operator"],
    outcome: "その口コミが顧客向けのページに出なくなっている",
  },

  editSalonPage: {
    name: "サロンの紹介ページを変える",
    group: "salon",
    actors: ["owner"],
    outcome: "変えた写真と説明が、顧客向けのページに出ている",
  },
  changeMenu: {
    name: "メニューと料金を変える",
    group: "salon",
    actors: ["owner"],
    outcome: "変えたメニューと料金で予約を受け付けている",
  },
  changeBusinessHours: {
    name: "受付時間を変える",
    group: "salon",
    actors: ["owner"],
    outcome: "変えた受付時間の中だけで予約できるようになっている",
  },
  viewSales: {
    name: "売上を確かめる",
    group: "salon",
    actors: ["owner"],
    outcome: "期間・担当者・メニューごとの売上が分かっている",
  },

  changeShift: {
    name: "出勤日を登録する",
    group: "staff",
    actors: ["staff", "owner"],
    outcome: "出勤する時間だけ、担当者として予約を受けられるようになっている",
  },
  inviteStaff: {
    name: "スタッフを招待する",
    group: "staff",
    actors: ["owner"],
    outcome: "招待した人に、ログインするための案内が届いている",
  },
  changeStaffRole: {
    name: "スタッフの権限を変える",
    group: "staff",
    actors: ["owner"],
    outcome: "変えた権限で使える画面だけが開けるようになっている",
  },
  removeStaff: {
    name: "退職したスタッフを外す",
    group: "staff",
    actors: ["owner"],
    outcome: "その人がサロンの情報を見られなくなっている",
  },

  applyForService: {
    name: "サービスの利用を申し込む",
    group: "contract",
    actors: ["owner"],
    outcome: "申し込みが運営の審査待ちになっている",
  },
  reviewApplication: {
    name: "サロンの申し込みを審査する",
    group: "contract",
    actors: ["operator"],
    outcome: "承認したサロンが予約を受け付けられるようになっている",
  },
  changePlan: {
    name: "契約プランを変える",
    group: "contract",
    actors: ["owner"],
    outcome: "次の請求から、変えたプランの料金になっている",
  },
  changePaymentMethod: {
    name: "支払い方法を変える",
    group: "contract",
    actors: ["owner"],
    outcome: "次の請求から、変えたカードで支払われるようになっている",
  },
  viewInvoice: {
    name: "請求書を確かめる",
    group: "contract",
    actors: ["owner"],
    outcome: "請求の内容が分かり、請求書を保存できている",
  },
  cancelContract: {
    name: "解約する",
    group: "contract",
    actors: ["owner"],
    outcome: "契約の終了日が決まり、その後は請求されなくなっている",
  },
  chargeMonthlyFee: {
    name: "月額料金を請求する",
    group: "contract",
    actors: ["system"],
    outcome: "契約中のサロンに、プランどおりの料金が請求されている",
  },
  notifyPaymentFailure: {
    name: "支払いの失敗を知らせる",
    group: "contract",
    actors: ["system"],
    outcome: "サロンの管理者に、支払い方法を直す案内が届いている",
  },
  managePlans: {
    name: "料金プランを変える",
    group: "contract",
    actors: ["operator"],
    outcome: "新しく契約するサロンが、変えたプランを選べるようになっている",
  },

  readNotice: {
    name: "お知らせを読む",
    group: "support",
    actors: ["guest", "customer", "staff", "owner"],
    outcome: "サービスの変更や停止の予定が分かっている",
  },
  postNotice: {
    name: "お知らせを配信する",
    group: "support",
    actors: ["operator"],
    outcome: "選んだ相手の画面に、お知らせが出ている",
  },
  sendInquiry: {
    name: "運営に問い合わせる",
    group: "support",
    actors: ["guest", "customer", "staff", "owner"],
    outcome: "問い合わせが運営に届いている",
  },
  answerInquiry: {
    name: "問い合わせに答える",
    group: "support",
    actors: ["operator"],
    outcome: "問い合わせた人に回答が届いている",
  },

  viewServiceStatus: {
    name: "サービスの利用状況を見る",
    group: "operation",
    actors: ["operator"],
    outcome: "契約数・予約数・解約数の動きが分かっている",
  },
  suspendSalon: {
    name: "サロンの利用を止める",
    group: "operation",
    actors: ["operator"],
    outcome: "そのサロンに新しい予約が入らなくなっている",
  },
  resumeSalon: {
    name: "サロンの利用を再開する",
    group: "operation",
    actors: ["operator"],
    outcome: "そのサロンが、また予約を受け付けられるようになっている",
  },
  manageOperators: {
    name: "運営メンバーを追加・削除する",
    group: "operation",
    actors: ["operator"],
    outcome: "必要な人だけが運営の画面を使えるようになっている",
  },
  viewAuditLog: {
    name: "操作の記録を確かめる",
    group: "operation",
    actors: ["operator"],
    outcome: "誰が、いつ、何を変えたかが分かっている",
  },
} as const satisfies UseCaseList<Actor, keyof typeof useCaseGroups>;

export type UseCaseId = keyof typeof useCases;
