/** 顧客、サロンのスタッフ、サロンの管理者、SaaS の運営者 */
export type Role = "customer" | "staff" | "owner" | "operator";

/** 自動で動くユースケースは "system" が行う */
export type Actor = Role | "system";
