import { apiListOf } from "../api-list.ts";
import type { Role } from "./roles.ts";

export const apis = apiListOf<Role>()({
  // 顧客向け（toC）
  listSalons: {
    method: "GET",
    path: "/salons",
    summary: "サロンを探す",
    access: "public",
  },
  getSalon: {
    method: "GET",
    path: "/salons/{salonId}",
    summary: "サロンの情報とメニューを取得する",
    access: "public",
  },
  listOpenSlots: {
    method: "GET",
    path: "/salons/{salonId}/open-slots",
    summary: "予約できる時間を一覧で取得する",
    access: "public",
  },
  createAppointment: {
    method: "POST",
    path: "/salons/{salonId}/appointments",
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
    path: "/me/appointments/{appointmentId}/cancel",
    summary: "自分の予約を取り消す",
    access: ["customer"],
  },

  // サロン向け（Org）。自分のサロンのデータだけを扱う
  applyForService: {
    method: "POST",
    path: "/org/applications",
    summary: "サービスの利用を申し込む",
    access: "public",
  },
  listOrgAppointments: {
    method: "GET",
    path: "/org/appointments",
    summary: "指定した日の予約を一覧で取得する",
    access: ["staff", "owner"],
  },
  updateMenus: {
    method: "PUT",
    path: "/org/menus",
    summary: "メニューと料金を変える",
    access: ["owner"],
  },
  updateBusinessHours: {
    method: "PUT",
    path: "/org/business-hours",
    summary: "受付時間を変える",
    access: ["owner"],
  },
  listMembers: {
    method: "GET",
    path: "/org/members",
    summary: "スタッフを一覧で取得する",
    access: ["owner"],
  },
  inviteMember: {
    method: "POST",
    path: "/org/invitations",
    summary: "スタッフを招待する",
    access: ["owner"],
  },
  updatePlan: {
    method: "PUT",
    path: "/org/plan",
    summary: "契約プランを変える",
    access: ["owner"],
  },

  // 運営向け（Admin）。すべてのサロンを扱う
  listAllSalons: {
    method: "GET",
    path: "/admin/salons",
    summary: "審査待ちや停止中も含めて、サロンを一覧で取得する",
    access: ["operator"],
  },
  approveSalon: {
    method: "POST",
    path: "/admin/salons/{salonId}/approve",
    summary: "サロンの申し込みを承認する",
    access: ["operator"],
  },
  rejectSalon: {
    method: "POST",
    path: "/admin/salons/{salonId}/reject",
    summary: "サロンの申し込みを断る",
    access: ["operator"],
  },
  suspendSalon: {
    method: "POST",
    path: "/admin/salons/{salonId}/suspend",
    summary: "サロンの利用を止める",
    access: ["operator"],
  },
});

export type ApiId = keyof typeof apis;
