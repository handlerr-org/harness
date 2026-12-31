import type { UseCaseList } from "../use-case-list.ts";
import type { Actor } from "./roles.ts";

export const useCases = {
  // 顧客向け（toC）
  findSalon: {
    name: "サロンと空き時間を探す",
    actors: ["customer"],
    outcome: "行きたいサロンとメニュー、予約できる時間が分かっている",
  },
  bookAppointment: {
    name: "予約する",
    actors: ["customer"],
    outcome: "予約が確定し、その時間をほかの人が予約できなくなっている",
  },
  cancelAppointment: {
    name: "予約を取り消す",
    actors: ["customer"],
    outcome: "予約がなくなり、その時間をほかの人が予約できるようになっている",
  },
  remindAppointment: {
    name: "前日に予約を知らせる",
    actors: ["system"],
    outcome: "翌日に予約がある顧客に通知が届いている",
  },

  // サロン向け（Org）
  applyForService: {
    name: "サービスの利用を申し込む",
    actors: ["owner"],
    outcome: "申し込みが運営の審査待ちになっている",
  },
  checkSchedule: {
    name: "1 日の予約を確かめる",
    actors: ["staff", "owner"],
    outcome: "その日に来る人と、メニュー、担当者が分かっている",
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
  inviteStaff: {
    name: "スタッフを招待する",
    actors: ["owner"],
    outcome: "招待した人に、ログインするための案内が届いている",
  },
  changePlan: {
    name: "契約プランを変える",
    actors: ["owner"],
    outcome: "次の請求から、変えたプランの料金になっている",
  },

  // 運営向け（Admin）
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

  // 共通
  signIn: {
    name: "ログインする",
    actors: ["customer", "staff", "owner", "operator"],
    outcome: "自分の役割で使える画面が開いている",
  },
} as const satisfies UseCaseList<Actor>;

export type UseCaseId = keyof typeof useCases;
