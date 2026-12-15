export interface NewsArticle {
  slug: string;
  title: string;
  /** YYYY-MM-DD */
  date: string;
  image: string | null;
  /** null の記事は一覧に出すだけで、詳細ページは作らない */
  content: string | null;
}

export const newsArticles: NewsArticle[] = [
  {
    slug: "20240217",
    title: "【おとまなび】アンサンブル交流会開催決定！！",
    date: "2024-02-17",
    image: null,
    content: `このたび、「おとまなびコース」にて
「アンサンブル＆交流オフ会」を開催することとなりました♪
オーナー自身も初の試みなのですが
ご参加の皆さんにペアを組んでいただき
それぞれのパートを当日までに練習し
当日ゆるっと合わせをしてみて
アンサンブルを体験してみよう♪
という会です！

なかなかアンサンブルの機会がない…

というお声から、開催しようという運びになりました。

当日は、合わせを聴いてもよし、
持ち寄りパーティーの予定なので
食べながら飲みながら交流もよし、
緊張感のないゆるりとした雰囲気を
つくりたいと思っています(^^)

今回のように、おとまなびでは
メンバーの皆さんからのご意見をもとに

「あんなこともやってみよう！」

といろんな企画を一緒に作っていきます♪

もしご興味おありの方は
「おとまなびコース」へご参加お待ちしています！

※おとまなびコースには人数制限がございます。`,
  },
  {
    slug: "20240121",
    title: "「メンタルトレーニング研究家 大木美穂先生による特別講座」開講決定!!",
    date: "2024-01-21",
    image: "/images/miho.jpg",
    content: `このたび、「おとまなびコース」にて
ドイツ在住のメンタルトレーニング研究者、大木美穂先生による
メンタルトレーニング講座を開講する運びとなりました！

2024年1月より全12回を予定。

演奏本番の緊張やあがりにお悩みの方、
メンタルをコントロールして味方につけ、
演奏本番を楽しみましょう！！

ぜひこの機会におとまなびにご参加ください♪


大木美穂先生　プロフィール

ピアニスト、ピアノ教育家、日独通訳翻訳者、日本語教育家、エアフルト大学音楽教員養成課程非常勤講師、TEDx登壇者。
横浜国立大学在学中に日本政府より奨学金給付を受け、ドイツのエアフルト大学に一年間留学。
その後再度渡独し、マルティン・ルター大学ハレ・ヴィッテンヴェルクのピアノ教育修士課程を最高得点で修了。
2022年同大学院で「スポーツ心理学を応用した音楽家のためのメンタルトレーニング」の研究により博士号（PhD）を取得。
現在「音楽家のためのメンタルトレーニングLABO」を主宰するほか、論文や記事の執筆、
音楽家やアスリートなどパフォーマーに向けたメンタルトレーニングのワークショップや講演を行っている。
プライベートでは5歳の長女と1歳の双子男児の母。ドイツ在住。`,
  },
  {
    slug: "20230918",
    title:
      "クラシック愛好家のためのオンラインコミュニティ「おといのちオンライン」開設のお知らせ",
    date: "2023-09-18",
    image: null,
    content: null,
  },
];

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"] as const;

/** "2024-02-17" → { date: "2024.02.17", day: "Sat" } */
export function formatNewsDate(isoDate: string) {
  const [y, m, d] = isoDate.split("-").map(Number);
  const day = WEEKDAYS[new Date(Date.UTC(y, m - 1, d)).getUTCDay()];
  return { date: isoDate.replaceAll("-", "."), day };
}

export function getNewsArticle(slug: string): NewsArticle | undefined {
  return newsArticles.find(
    (article) => article.slug === slug && article.content !== null,
  );
}
