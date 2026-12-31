import type { UseCaseList } from "../use-case-list.ts";
import type { Actor } from "./roles.ts";

export const useCases = {
  // 顧客向け（toC）: ログイン前
  learnService: {
    name: "サービスの内容を知る",
    actors: ["guest"],
    outcome: "何ができるサービスかが分かり、サロンを探し始めている",
  },
  signUp: {
    name: "会員登録する",
    actors: ["guest"],
    outcome: "会員になり、予約できるようになっている",
  },
  continueBooking: {
    name: "予約の途中でログインして続ける",
    actors: ["guest"],
    outcome: "選んだメニューと時間のまま、予約の手続きに戻っている",
  },

  // 顧客向け（toC）: ログイン前と後の両方
  findSalon: {
    name: "サロンと空き時間を探す",
    actors: ["guest", "customer"],
    outcome: "行きたいサロンとメニュー、予約できる時間が分かっている",
  },

  // 顧客向け（toC）: ログイン後
  viewNextAppointment: {
    name: "次の予約を確かめる",
    actors: ["customer"],
    outcome: "次に行く日時とサロンが分かっている",
  },
  saveFavorite: {
    name: "サロンをお気に入りに入れる",
    actors: ["customer"],
    outcome: "お気に入りの一覧から、そのサロンをすぐ開けるようになっている",
  },
  bookAppointment: {
    name: "予約する",
    actors: ["customer"],
    outcome: "予約が確定し、その時間をほかの人が予約できなくなっている",
  },
  rescheduleAppointment: {
    name: "予約の日時を変える",
    actors: ["customer"],
    outcome: "新しい日時で予約が確定し、元の時間が空いている",
  },
  cancelAppointment: {
    name: "予約を取り消す",
    actors: ["customer"],
    outcome: "予約がなくなり、その時間をほかの人が予約できるようになっている",
  },
  viewHistory: {
    name: "過去の予約を見る",
    actors: ["customer"],
    outcome: "いつ、どのサロンで何を受けたかが分かっている",
  },
  writeReview: {
    name: "口コミを書く",
    actors: ["customer"],
    outcome: "来店したサロンのページに口コミが載っている",
  },
  editProfile: {
    name: "会員情報を変える",
    actors: ["customer"],
    outcome: "次の予約から、変えた情報がサロンに伝わるようになっている",
  },
  deleteAccount: {
    name: "退会する",
    actors: ["customer"],
    outcome: "ログインできなくなり、個人情報が消えている",
  },
  signOut: {
    name: "ログアウトする",
    actors: ["customer"],
    outcome: "ログイン前の状態に戻り、会員の情報が見えなくなっている",
  },
  confirmAppointment: {
    name: "予約の確定や変更を知らせる",
    actors: ["system"],
    outcome: "顧客とサロンに、予約の内容が届いている",
  },
  remindAppointment: {
    name: "前日に予約を知らせる",
    actors: ["system"],
    outcome: "翌日に予約がある顧客に通知が届いている",
  },

  // サロン向け（Org）: 日々の業務
  checkSchedule: {
    name: "1 日の予約を確かめる",
    actors: ["staff", "owner"],
    outcome: "その日に来る人と、メニュー、担当者が分かっている",
  },
  bookByPhone: {
    name: "電話で受けた予約を登録する",
    actors: ["staff", "owner"],
    outcome: "登録した時間を、ほかの人が予約できなくなっている",
  },
  changeCustomerAppointment: {
    name: "顧客の予約を変更・取り消しする",
    actors: ["staff", "owner"],
    outcome: "変更した内容が顧客に伝わっている",
  },
  recordVisit: {
    name: "来店や無断キャンセルを記録する",
    actors: ["staff", "owner"],
    outcome: "来店の結果が、顧客の履歴と売上に反映されている",
  },
  viewCustomer: {
    name: "顧客の来店履歴を見る",
    actors: ["staff", "owner"],
    outcome: "接客の前に、前回の内容と注意することが分かっている",
  },
  writeCustomerNote: {
    name: "顧客のメモを書く",
    actors: ["staff", "owner"],
    outcome: "次に担当する人が、メモを読めるようになっている",
  },
  changeShift: {
    name: "出勤日を登録する",
    actors: ["staff", "owner"],
    outcome: "出勤する時間だけ、担当者として予約を受けられるようになっている",
  },

  // サロン向け（Org）: 店舗の運営
  editSalonPage: {
    name: "サロンの紹介ページを変える",
    actors: ["owner"],
    outcome: "変えた写真と説明が、顧客向けのページに出ている",
  },
  changeMenu: {
    name: "メニューと料金を変える",
    actors: ["owner"],
    outcome: "変えたメニューと料金で予約を受け付けている",
  },
  changeBusinessHours: {
    name: "受付時間を変える",
    actors: ["owner"],
    outcome: "変えた受付時間の中だけで予約できるようになっている",
  },
  replyReview: {
    name: "口コミに返信する",
    actors: ["owner"],
    outcome: "返信が、口コミと一緒に顧客向けのページに出ている",
  },
  viewSales: {
    name: "売上を確かめる",
    actors: ["owner"],
    outcome: "期間・担当者・メニューごとの売上が分かっている",
  },
  inviteStaff: {
    name: "スタッフを招待する",
    actors: ["owner"],
    outcome: "招待した人に、ログインするための案内が届いている",
  },
  changeStaffRole: {
    name: "スタッフの権限を変える",
    actors: ["owner"],
    outcome: "変えた権限で使える画面だけが開けるようになっている",
  },
  removeStaff: {
    name: "退職したスタッフを外す",
    actors: ["owner"],
    outcome: "その人がサロンの情報を見られなくなっている",
  },

  // サロン向け（Org）: 契約
  applyForService: {
    name: "サービスの利用を申し込む",
    actors: ["owner"],
    outcome: "申し込みが運営の審査待ちになっている",
  },
  changePlan: {
    name: "契約プランを変える",
    actors: ["owner"],
    outcome: "次の請求から、変えたプランの料金になっている",
  },
  changePaymentMethod: {
    name: "支払い方法を変える",
    actors: ["owner"],
    outcome: "次の請求から、変えたカードで支払われるようになっている",
  },
  viewInvoice: {
    name: "請求書を確かめる",
    actors: ["owner"],
    outcome: "請求の内容が分かり、請求書を保存できている",
  },
  cancelContract: {
    name: "解約する",
    actors: ["owner"],
    outcome: "契約の終了日が決まり、その後は請求されなくなっている",
  },
  chargeMonthlyFee: {
    name: "月額料金を請求する",
    actors: ["system"],
    outcome: "契約中のサロンに、プランどおりの料金が請求されている",
  },
  notifyPaymentFailure: {
    name: "支払いの失敗を知らせる",
    actors: ["system"],
    outcome: "サロンの管理者に、支払い方法を直す案内が届いている",
  },

  // 運営向け（Admin）
  viewServiceStatus: {
    name: "サービスの利用状況を見る",
    actors: ["operator"],
    outcome: "契約数・予約数・解約数の動きが分かっている",
  },
  reviewApplication: {
    name: "サロンの申し込みを審査する",
    actors: ["operator"],
    outcome: "承認したサロンが予約を受け付けられるようになっている",
  },
  suspendSalon: {
    name: "サロンの利用を止める",
    actors: ["operator"],
    outcome: "そのサロンに新しい予約が入らなくなっている",
  },
  resumeSalon: {
    name: "サロンの利用を再開する",
    actors: ["operator"],
    outcome: "そのサロンが、また予約を受け付けられるようになっている",
  },
  hideReview: {
    name: "不適切な口コミを非表示にする",
    actors: ["operator"],
    outcome: "その口コミが顧客向けのページに出なくなっている",
  },
  answerInquiry: {
    name: "問い合わせに答える",
    actors: ["operator"],
    outcome: "問い合わせた人に回答が届いている",
  },
  postNotice: {
    name: "お知らせを配信する",
    actors: ["operator"],
    outcome: "選んだ相手の画面に、お知らせが出ている",
  },
  managePlans: {
    name: "料金プランを変える",
    actors: ["operator"],
    outcome: "新しく契約するサロンが、変えたプランを選べるようになっている",
  },
  manageOperators: {
    name: "運営メンバーを追加・削除する",
    actors: ["operator"],
    outcome: "必要な人だけが運営の画面を使えるようになっている",
  },
  viewAuditLog: {
    name: "操作の記録を確かめる",
    actors: ["operator"],
    outcome: "誰が、いつ、何を変えたかが分かっている",
  },

  // 共通
  signIn: {
    name: "ログインする",
    actors: ["guest", "staff", "owner", "operator"],
    outcome: "自分の役割で使える画面が開いている",
  },
  resetPassword: {
    name: "パスワードを再設定する",
    actors: ["guest", "staff", "owner", "operator"],
    outcome: "新しいパスワードでログインできるようになっている",
  },
  readNotice: {
    name: "お知らせを読む",
    actors: ["guest", "customer", "staff", "owner"],
    outcome: "サービスの変更や停止の予定が分かっている",
  },
  sendInquiry: {
    name: "運営に問い合わせる",
    actors: ["guest", "customer", "staff", "owner"],
    outcome: "問い合わせが運営に届いている",
  },
} as const satisfies UseCaseList<Actor>;

export type UseCaseId = keyof typeof useCases;
