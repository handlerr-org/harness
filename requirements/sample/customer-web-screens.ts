import { webScreenListOf } from "../screen-list.ts";
import { type Role, prefixes } from "./roles.ts";

// ログインの有無でヘッダーとサイドバーが変わるので、URL を分ける。ログイン前は /public、ログイン後は /customer の下に置く。
// 会員がログイン前の URL を開いたら、/customer の同じ画面（トップなどは会員ホーム）に移す。
// ログインしていない人が /customer の URL を開いたら、ログインのあとに元の画面へ戻す。
export const customerWebScreens = webScreenListOf<Role>(prefixes)({
  top: {
    name: "トップ",
    path: "/",
    purpose: "サービスの説明を読み、サロンを探し始める",
    access: ["guest"],
  },
  salonSearch: {
    name: "サロンを探す",
    path: "/public/salons",
    purpose: "地域・日時・メニューでサロンを探す",
    access: ["guest"],
  },
  salonDetail: {
    name: "サロンの詳細",
    path: "/public/salons/{salonId}",
    purpose: "メニューと料金、空き時間、口コミを見る。予約するときはログインか会員登録に進む",
    access: ["guest"],
  },
  signUp: {
    name: "会員登録",
    path: "/public/sign-up",
    purpose: "名前と連絡先を入力して会員になる",
    access: ["guest"],
  },
  login: {
    name: "ログイン",
    path: "/public/login",
    purpose: "ログインする",
    access: ["guest"],
  },
  passwordReset: {
    name: "パスワードの再設定",
    path: "/public/password-reset",
    purpose: "新しいパスワードを決める",
    access: ["guest"],
  },
  notices: {
    name: "お知らせ",
    path: "/public/notices",
    purpose: "サービスからのお知らせを読む",
    access: ["guest"],
  },
  contact: {
    name: "問い合わせ",
    path: "/public/contact",
    purpose: "内容を書いて、運営に問い合わせる",
    access: ["guest"],
  },
  home: {
    name: "会員ホーム",
    path: "/customer",
    purpose: "次の予約とお気に入りのサロンを見る",
    access: ["customer"],
  },
  memberSalonSearch: {
    name: "サロンを探す（会員）",
    path: "/customer/salons",
    purpose: "地域・日時・メニューでサロンを探す",
    access: ["customer"],
  },
  memberSalonDetail: {
    name: "サロンの詳細（会員）",
    path: "/customer/salons/{salonId}",
    purpose: "メニューと料金、空き時間、口コミを見る。予約に進み、お気に入りに入れる",
    access: ["customer"],
  },
  booking: {
    name: "予約",
    path: "/customer/salons/{salonId}/book",
    purpose: "メニュー・担当者・時間を選んで予約する",
    access: ["customer"],
  },
  appointments: {
    name: "予約の一覧",
    path: "/customer/appointments",
    purpose: "これからの予約と過去の予約を見る",
    access: ["customer"],
  },
  appointmentDetail: {
    name: "予約の詳細",
    path: "/customer/appointments/{appointmentId}",
    purpose: "予約の内容を確かめ、日時の変更や取り消しをする",
    access: ["customer"],
  },
  reviewNew: {
    name: "口コミを書く",
    path: "/customer/appointments/{appointmentId}/review",
    purpose: "来店したサロンの評価と感想を書く",
    access: ["customer"],
  },
  favorites: {
    name: "お気に入り",
    path: "/customer/favorites",
    purpose: "お気に入りのサロンを見る",
    access: ["customer"],
  },
  profile: {
    name: "会員情報",
    path: "/customer/profile",
    purpose: "会員情報を変える。ログアウトや退会をする",
    access: ["customer"],
  },
  memberNotices: {
    name: "お知らせ（会員）",
    path: "/customer/notices",
    purpose: "サービスからのお知らせを読む",
    access: ["customer"],
  },
  memberContact: {
    name: "問い合わせ（会員）",
    path: "/customer/contact",
    purpose: "内容を書いて、運営に問い合わせる",
    access: ["customer"],
  },
});

export type CustomerWebScreenId = keyof typeof customerWebScreens;
