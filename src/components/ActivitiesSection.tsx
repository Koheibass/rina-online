import Link from "next/link";
import { ActivityTitle } from "./ActivityTitle";

// 本文中の "\u2060"（ワードジョイナー）は、その位置で改行させないための目印

/** 活動内容の本文ブロック: 段落・吹き出し風の一言・講座一覧・注記 */
type Block =
  | string
  | { type: "quotes"; lines: string[] }
  | {
      type: "lectures";
      /** 開催ペースなど、一覧の上に目立たせて出す情報 */
      schedule: string[];
      items: {
        year: string;
        teacher: string;
        /** 先生のプロフィールページ（名前を押すと別タブで開く） */
        teacherUrl: string;
        title: string;
      }[];
    }
  | { type: "note"; text: string }
  | { type: "announce"; year: string; title: string; href: string };

interface Activity {
  title: string;
  blocks: Block[];
  /** 2列のときに横幅いっぱいを使う */
  wide?: boolean;
}

interface ActivityGroup {
  label: string;
  labelEn: string;
  /** グループの目印の色（3つの魅力の「学ぶ」「つながる」と揃える） */
  labelClass: string;
  noteClass: string;
  /** 活動タイトルの下線の色 */
  underlineClass: string;
  activities: Activity[];
}

const GROUPS: ActivityGroup[] = [
  {
    label: "学びを深める",
    labelEn: "Learn",
    labelClass: "bg-sand text-ink",
    noteClass: "text-gold",
    underlineClass: "decoration-gold",
    activities: [
      {
        title: "プロの講師によるおとまなび限定オンライン講座",
        wide: true,
        blocks: [
          "ここでしか受けられない、特別なオリジナル講座。",
          "毎年、各分野の専門家を講師と\u2060してお招きし、メンバーの皆さまのご意見やご要望をもとに、オーナーが講師の先生と直接相談を重ねながら講座を企画しています。",
          "大人になってからも、音楽について体系的に学べる貴重な機会です。",
          // 次年度の講座のお知らせ（目立たせる）
          {
            type: "announce",
            year: "2027",
            title: "和声で読み解く楽曲分析",
            href: "/lectures",
          },
          {
            type: "lectures",
            schedule: ["月1回", "全12回"],
            items: [
              {
                year: "2026",
                teacher: "北原至先生",
                teacherUrl: "https://note.com/itaru_kitahara/n/n35374dd6c7f8",
                title: "西洋音楽史概説",
              },
              {
                year: "2025",
                teacher: "山本篤先生",
                teacherUrl: "https://mergelabo.com/profile/",
                title: "演奏者のための音楽運動学",
              },
              {
                year: "2024",
                teacher: "大木美穂先生",
                teacherUrl: "https://www.morepiano.info/ja/",
                title: "演奏者のための メンタルトレーニング",
              },
            ],
          },
          "過去の講座も含め、すべてのアーカイブが見放題。ご自身のペースで、何度でも学びを深めていただけます。",
        ],
      },
      {
        title: "ピアニスト赤星里奈に気軽に質問",
        blocks: [
          "演奏の悩みや練習方法、楽譜の読み方など、ひとりでは解決できなかった疑問を、文章や動画で気軽にご質問いただけます。",
          "プロの視点に触れることで、新たな気づきや発見につながることも。",
          "どんな小さな疑問でも大歓迎。初心者の方も遠慮なくご質問ください。",
        ],
      },
      {
        title: "みんなで楽しむ音楽鑑賞会",
        blocks: [
          "おすすめのクラシック音源を、オーナーによる楽曲解説とともに楽しむ音楽鑑賞会。",
          "作品が生まれた背景や作曲家にまつわるエピソードなどを知ることで、音楽を聴く楽しみがさらに広がります。",
          "「自分では選ばなかった作品や、知らなかった演奏家に出会える」と、毎回ご好評いただいています。",
          "楽曲解説を含め、過去の鑑賞会もすべてアーカイブ見放題です。",
        ],
      },
    ],
  },
  {
    label: "仲間とつながる",
    labelEn: "Connect",
    labelClass: "bg-mauve-soft text-ink",
    noteClass: "text-mauve",
    underlineClass: "decoration-mauve",
    activities: [
      {
        title: "日々の練習日記",
        blocks: [
          {
            type: "quotes",
            lines: ["今日はここまで弾けた！", "練習でこんな発見があった！"],
          },
          "そんな日々の小さな喜びや成長を、仲間と分かち合う場所です。",
          "お互いの日記にコメントし、励まし合うことが、練習のモチベーションにもつながります。",
          "また、オーナー赤星里奈も不定期で練習日記を更新。プロの演奏家が普段どのように練習に向き合っているのか、のぞいてみることができます。",
        ],
      },
      {
        title: "暮らしを楽しむ日記",
        blocks: [
          "せっかく音楽を通じて出会った仲間。話題が音楽だけにとどまるのは、少しもったいない。",
          "健康づくりやグルメ、日々の暮らしについてなど、音楽以外の話題でも交流を楽しんでいただいています。",
          // "\u2060"（ワードジョイナー）で「をも」の間の改行を防ぐ
          "音楽をきっかけに生まれたつながりが、お互いの人生を\u2060も豊かに彩っていきます。",
        ],
      },
      {
        title: "チャレンジ企画",
        blocks: [
          "2ヶ月に一度発表されるテーマに沿って、新しい作品にチャレンジする人気の企画です。",
          "普段なら選ばなかった作品との出会いや、同じテーマに取り組む仲間からの刺激を楽しめます。",
          "参加は自由。それぞれのペースで、新しい音楽の世界を広げてみましょう。",
        ],
      },
      {
        title: "オンライン発表会・交流会",
        blocks: [
          "半年に一度、オンライン発表会を開催しています。",
          "仲間の演奏を聴くことは、新たな刺激や学びにつながります。",
          "また、ひとりでは難しい目標設定も、発表会という楽しみがあることで、日々の練習がより充実したものに。",
          "演奏レベルを問わず、お互いの頑張りを温かく応援し合える発表会です。",
        ],
      },
      {
        title: "オフ会・弾き合い交流会",
        wide: true,
        blocks: [
          "オンラインで出会った仲間と、実際に顔を合わせて演奏したり、お茶を楽しみながら語り合ったり。",
          "大人になってから出会う音楽仲間との、かけがえのない時間をお楽しみください。",
          { type: "note", text: "※不定期開催・参加費別途" },
        ],
      },
    ],
  },
];

function ActivityBlock({ block }: { block: Block }) {
  if (typeof block === "string") return <p>{block}</p>;

  if (block.type === "quotes") {
    return (
      <div className="flex flex-wrap gap-2">
        {block.lines.map((line) => (
          <span
            key={line}
            className="inline-block bg-white rounded-full px-4 py-1 text-mauve-deep font-bold shadow-soft"
          >
            {line}
          </span>
        ))}
      </div>
    );
  }

  if (block.type === "announce") {
    return (
      // 帯全体を講座ページへのリンクにする
      <Link
        href={block.href}
        className="group flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-5 rounded-xl bg-mauve-deep text-white px-5 py-4 lg:px-7 lg:py-5 shadow-button no-underline transition-all duration-300 hover:bg-mauve hover:-translate-y-0.5"
      >
        <span className="self-start sm:self-auto shrink-0 rounded-full bg-white text-mauve-deep px-3 py-0.5 text-[13px] font-bold tracking-[0.15em]">
          NEW
        </span>
        <p className="flex-1 text-[16px] lg:text-[20px] font-bold leading-relaxed tracking-[0.06em]">
          <span className="font-label italic font-medium text-[20px] lg:text-[26px] mr-1">
            {block.year}
          </span>
          年は「{block.title}」講座に決定！
        </p>
        <span className="self-end sm:self-auto shrink-0 text-[14px] lg:text-[15px] tracking-[0.1em] whitespace-nowrap">
          詳しく見る
          <span
            aria-hidden="true"
            className="inline-block ml-1 transition-transform group-hover:translate-x-1"
          >
            →
          </span>
        </span>
      </Link>
    );
  }

  if (block.type === "lectures") {
    return (
      <div className="bg-white rounded-xl px-5 py-4 lg:px-6">
        <div className="flex flex-wrap items-center gap-2 pb-3 mb-3 border-b border-line">
          <span className="text-[14px] text-ink-soft mr-1">
            各講座とも
          </span>
          {block.schedule.map((item) => (
            <span
              key={item}
              className="rounded-full bg-sand px-3 py-0.5 text-[15px] font-bold text-ink tracking-[0.08em]"
            >
              {item}
            </span>
          ))}
        </div>
        {/* 年を左の列に固定し、右に「先生名／講座名」を2段で揃える */}
        <ul className="divide-y divide-line">
          {block.items.map((item) => (
            <li
              key={item.year}
              className="grid grid-cols-[auto_1fr] items-baseline gap-x-4 py-2.5 first:pt-0 last:pb-0"
            >
              <span className="font-label italic text-mauve text-[20px] lg:text-[22px] leading-none">
                {item.year}
              </span>
              <div className="leading-relaxed">
                <div className="text-[13px] lg:text-[14px] text-ink-soft">
                  <a
                    href={item.teacherUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-mauve-deep underline decoration-mauve-soft decoration-1 underline-offset-4 hover:decoration-mauve transition-colors"
                  >
                    {item.teacher}
                  </a>
                </div>
                {/* 「」の余白ぶん左に寄せて先生名と頭を揃え、2行目以降は「の内側から始める */}
                <div className="font-bold -ml-[0.5em] pl-[1em] -indent-[1em]">「{item.title}」</div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    );
  }

  return (
    <p className="text-[14px] text-ink-soft">{block.text}</p>
  );
}

export function ActivitiesSection() {
  return (
    <section className="mb-8">
      <div className="bg-white rounded-2xl shadow-card p-6 lg:p-10">
        <h3
          id="activities"
          className="text-center text-ink mb-4 lg:mb-6 scroll-mt-20"
        >
          <div className="text-[20px] lg:text-[32px] font-bold tracking-[0.12em]">
            充実した活動内容
          </div>
          <div className="section-subtitle">Activities</div>
        </h3>
        <p className="text-center text-[15px] lg:text-[18px] font-bold text-mauve-deep mb-8 lg:mb-12">
          音楽の楽しみ方が、もっと広がる。
        </p>

        <div className="mx-auto max-w-5xl space-y-10 lg:space-y-14 [word-break:auto-phrase]">
          {GROUPS.map((group) => (
            <div key={group.label}>
              <h4 className="flex items-center gap-4 mb-5 lg:mb-6">
                <span
                  className={`${group.labelClass} inline-block rounded-full px-5 py-1.5 text-[16px] lg:text-[20px] font-bold tracking-[0.15em]`}
                >
                  {group.label}
                </span>
                <span className="font-label italic text-mauve-deep text-[15px] lg:text-[16px]">
                  {group.labelEn}
                </span>
                <span aria-hidden="true" className="flex-1 h-px bg-line" />
              </h4>

              <ul className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-6">
                {group.activities.map((activity) => (
                  <li
                    key={activity.title}
                    className={`bg-paper rounded-2xl p-5 lg:p-7 text-ink ${activity.wide ? "lg:col-span-2" : ""}`}
                  >
                    <ActivityTitle
                      noteClass={group.noteClass}
                      underlineClass={group.underlineClass}
                    >
                      {activity.title}
                    </ActivityTitle>
                    <div className="space-y-3 text-[15px] lg:text-[16px] leading-loose">
                      {activity.blocks.map((block, i) => (
                        <ActivityBlock key={i} block={block} />
                      ))}
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 lg:mt-14 text-center text-[15px] lg:text-[16px] text-ink leading-loose space-y-2 [word-break:auto-phrase]">
          <p>そのほかにも、さまざまな交流の場をご用意しています。</p>
          <p>
            積極的に活動に参加するのも、
            <br className="lg:hidden" />
            講座を楽しんだり、仲間の投稿を眺めたりしながら過ごすのも自由です。
          </p>
          <p className="pt-2 text-[16px] lg:text-[20px] font-bold text-mauve-deep">
            あなたらしい楽しみ方を、
            <br className="lg:hidden" />
            ぜひ見つけてください。
          </p>
        </div>
      </div>
    </section>
  );
}
