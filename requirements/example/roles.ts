export type Role = "applicant" | "approver";

/** 自動で動くユースケースは "system" が行う */
export type Actor = Role | "system";
