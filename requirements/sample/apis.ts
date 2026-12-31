import { apiListOf } from "../api-list.ts";
import type { Role } from "./roles.ts";

export const apis = apiListOf<Role>()({
  listMenus: {
    method: "GET",
    path: "/menus",
    summary: "メニューと料金を一覧で取得する",
    access: "public",
  },
  listOpenSlots: {
    method: "GET",
    path: "/open-slots",
    summary: "予約できる時間を一覧で取得する",
    access: "public",
  },
  createAppointment: {
    method: "POST",
    path: "/appointments",
    summary: "予約する",
    access: ["customer"],
  },
  listMyAppointments: {
    method: "GET",
    path: "/me/appointments",
    summary: "自分の予約を一覧で取得する",
    access: ["customer"],
  },
  cancelAppointment: {
    method: "POST",
    path: "/appointments/{appointmentId}/cancel",
    summary: "予約を取り消す",
    access: ["customer"],
  },
  listAppointments: {
    method: "GET",
    path: "/appointments",
    summary: "指定した日の予約を一覧で取得する",
    access: ["staff"],
  },
  updateBusinessHours: {
    method: "PUT",
    path: "/business-hours",
    summary: "受付時間を変える",
    access: ["staff"],
  },
});

export type ApiId = keyof typeof apis;
