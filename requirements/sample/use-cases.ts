import type { UseCaseList } from "../use-case-list.ts";
import type { Actor } from "./roles.ts";

export const useCases = {
  findOpenSlot: {
    name: "メニューと空き時間を調べる",
    actors: ["customer"],
    outcome: "受けたいメニューと、予約できる時間が分かっている",
  },
  signIn: {
    name: "ログインする",
    actors: ["customer", "staff"],
    outcome: "自分の役割で使える画面が開いている",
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
  checkSchedule: {
    name: "1 日の予約を確かめる",
    actors: ["staff"],
    outcome: "その日に来る人と、メニュー、時間が分かっている",
  },
  changeBusinessHours: {
    name: "受付時間を変える",
    actors: ["staff"],
    outcome: "変えた受付時間の中だけで予約できるようになっている",
  },
  remindAppointment: {
    name: "前日に予約を知らせる",
    actors: ["system"],
    outcome: "翌日に予約がある人に通知が届いている",
  },
} as const satisfies UseCaseList<Actor>;

export type UseCaseId = keyof typeof useCases;
