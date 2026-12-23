export const EXTERNAL_LINKS = {
  discord: "https://discord.com/invite/ccrhMDAuM2",
  discordApp: "https://discord.com/",
  iosApp: "https://apple.co/3w8XwWC",
  androidApp:
    "https://play.google.com/store/apps/details?id=com.discord&hl=ja&gl=US&pli=1&pcampaignid=pcampaignidMKT-Other-global-all-co-prtnr-py-PartBadge-Mar2515-1",
  squareOtoNakama:
    "https://checkout.square.site/merchant/MLEBAD16WCXRP/checkout/2RSMC3DZGZ6MDCATZEXDNDS4",
  squareOtoManabi:
    "https://checkout.square.site/merchant/MLEBAD16WCXRP/checkout/4QFAYUPSE5OZEK7ZTGV36V5A",
  email: "mailto:info@rina-akaboshi.com",
} as const;

export const COURSES = {
  otoNakama: {
    name: "おとなかまコース",
    planName: "♪おとなかまコース",
    price: "980円",
    priceUnit: "/月",
    /** false にすると「新規受付停止中」表示になり、入会ボタンが無効になる */
    acceptingNewMembers: false,
  },
  otoManabi: {
    name: "おとまなびコース",
    planName: "♪おとまなびコース",
    price: "3,900円",
    priceUnit: "/月",
    acceptingNewMembers: true,
  },
} as const;

export const NAV_ITEMS = [
  // ページ上の並び順に合わせる（"/#..." にして、トップ以外のページからも飛べるようにする）
  { href: "/#about", label: "おといのちオンラインとは" },
  { href: "/#thought", label: "オーナーの想い" },
  { href: "/#membership", label: "コース・料金" },
  { href: "/#join", label: "ご入会までの流れ" },
  { href: "/#notes", label: "注意事項" },
] as const;
