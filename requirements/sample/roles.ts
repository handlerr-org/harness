export type Role = "customer" | "staff";

/** 自動で動くユースケースは "system" が行う */
export type Actor = Role | "system";
