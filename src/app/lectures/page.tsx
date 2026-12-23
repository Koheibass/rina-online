import { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { PillButton } from "@/components/PillButton";
import { COURSES } from "@/lib/constants";
import {
  LECTURE_PAGE_BENEFITS,
  NEW_LECTURE,
  PAST_LECTURES,
  PAST_SESSION_COUNT,
  type Lecture,
  type LectureSession,
} from "@/lib/lectures";

export const metadata: Metadata = {
  title: "おとまなび限定オンライン講座",
  description: `${NEW_LECTURE.year}年の新講座「${NEW_LECTURE.title}」と、過去${PAST_LECTURES.length}年分・全${PAST_SESSION_COUNT}回の限定講座がアーカイブ見放題。`,
};

const course = COURSES.otoManabi;
const firstPastYear = PAST_LECTURES[PAST_LECTURES.length - 1].year;
const lastPastYear = PAST_LECTURES[0].year;

// 入会ボタンの行き先（Discord登録 → お支払い → DM の流れから始めてもらう）
const JOIN_HREF = "/#join";

/** 英字の小見出し + 日本語の大見出し */
function Heading({ en, children }: { en: string; children: React.ReactNode }) {
  return (
    <div className="text-center">
      <p className="font-label italic text-mauve-deep text-[16px] lg:text-[18px] tracking-[0.06em]">
        {en}
      </p>
      <h2 className="mt-1 text-[22px] lg:text-[32px] font-bold text-ink tracking-[0.1em] leading-relaxed text-balance">
        {children}
      </h2>
    </div>
  );
}

/** 講座の各回の一覧 */
function SessionList({ sessions }: { sessions: LectureSession[] }) {
  return (
    <ol className="divide-y divide-line">
      {sessions.map((s) => (
        <li
          key={s.label}
          className="grid grid-cols-1 sm:grid-cols-[9.5em_1fr] gap-x-4 gap-y-0.5 py-3 first:pt-0 last:pb-0"
        >
          <span className="text-[13px] lg:text-[14px] font-bold text-mauve tracking-[0.06em]">
            {s.label}
          </span>
          <div>
            <p className="text-[15px] lg:text-[16px] text-ink leading-relaxed">
              {s.title}
            </p>
            {s.items && (
              <ul className="mt-2 space-y-1.5 text-[14px] lg:text-[15px] text-ink-soft leading-relaxed">
                {s.items.map((item) => (
                  <li key={item} className="flex gap-2">
                    <span aria-hidden="true" className="text-gold">
                      ・
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </li>
      ))}
    </ol>
  );
}

/** 講座カードの見出し部分（年・タイトル・講師・回数） */
function LectureHeader({
  lecture,
  badge,
  meta,
}: {
  lecture: Lecture;
  badge: string;
  meta: string;
}) {
  return (
    <div className="text-center">
      <span className="inline-block rounded-full bg-mauve-deep text-white px-4 py-1 text-[13px] lg:text-[14px] font-bold tracking-[0.12em]">
        {badge}
      </span>
      <h3 className="mt-4 text-mauve-deep font-bold tracking-[0.06em] leading-relaxed">
        <span className="block font-label italic font-medium text-[30px] lg:text-[40px] leading-none">
          {lecture.year}
        </span>
        <span className="mt-2 inline-block text-[21px] lg:text-[30px] text-balance">
          {lecture.title}
        </span>
      </h3>
      <p className="mt-3 text-[15px] lg:text-[17px] text-ink">
        講師：
        <a
          href={lecture.teacherUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-mauve-deep underline decoration-mauve-soft underline-offset-4 hover:decoration-mauve"
        >
          {lecture.teacher}
        </a>
      </p>
      <p className="mt-2">
        <span className="inline-block rounded-full bg-sand px-4 py-0.5 text-[14px] lg:text-[15px] font-bold text-ink tracking-[0.08em]">
          {meta}
        </span>
      </p>
    </div>
  );
}

/** 講座の紹介文（キャッチ + 段落） */
/** 文中の **〜** を、大きめの太字＋マーカー風の下線で強調して表示する */
function Emphasized({ text }: { text: string }) {
  return text.split(/\*\*(.+?)\*\*/).map((part, i) =>
    // split の結果は「通常, 強調, 通常, …」の順に並ぶ
    i % 2 === 1 ? (
      <span
        key={i}
        className="text-[1.15em] font-bold text-mauve-deep bg-[linear-gradient(transparent_62%,var(--color-sand)_62%)] px-0.5"
      >
        {part}
      </span>
    ) : (
      part
    ),
  );
}

function LectureIntro({ lecture }: { lecture: Lecture }) {
  return (
    <div className="mt-6 lg:mt-8 [word-break:auto-phrase]">
      <p className="text-center text-[17px] lg:text-[22px] font-bold text-mauve-deep leading-relaxed text-balance">
        {lecture.catchcopy}
      </p>
      <div className="mt-4 space-y-3 text-[15px] lg:text-[17px] text-ink leading-[1.9]">
        {lecture.description.map((p) => (
          <p key={p}>
            <Emphasized text={p} />
          </p>
        ))}
      </div>
    </div>
  );
}

/** 料金とアーカイブ見放題をまとめた入会ボックス（ページ上部と下部で使う） */
function JoinBox({ compact = false }: { compact?: boolean }) {
  return (
    <div className="mx-auto max-w-xl rounded-2xl bg-white shadow-card border border-mauve-soft px-6 py-7 lg:px-10 lg:py-9 text-center">
      <p className="font-label italic text-mauve-deep text-[16px] lg:text-[18px]">
        Oto-Manabi
      </p>
      <p className="mt-1 text-[18px] lg:text-[22px] font-bold text-ink tracking-[0.1em]">
        {course.name}
      </p>
      <p className="mt-2 text-mauve-deep font-bold">
        <span className="text-[14px] lg:text-[16px] mr-1">月額</span>
        <span className="font-label text-[44px] lg:text-[56px] leading-none tracking-[0.02em]">
          {course.price.replace("円", "")}
        </span>
        <span className="text-[18px] lg:text-[22px]">円</span>
      </p>
      {!compact && (
        <ul className="mt-6 mx-auto w-fit max-w-full space-y-2.5 text-left text-[15px] lg:text-[17px] text-ink leading-relaxed [word-break:auto-phrase]">
          {LECTURE_PAGE_BENEFITS.map((b) => (
            <li key={b} className="flex items-start gap-2">
              <span
                aria-hidden="true"
                className="mt-[0.2em] flex size-[1.3em] shrink-0 items-center justify-center rounded-full bg-mauve-soft text-[0.75em] text-mauve-deep"
              >
                ✓
              </span>
              <span>{b}</span>
            </li>
          ))}
        </ul>
      )}
      {compact && (
        <p className="mt-3 text-[15px] lg:text-[17px] text-ink leading-relaxed [word-break:auto-phrase]">
          新講座も、過去{PAST_SESSION_COUNT}回分の講座も、
          <br />
          すべてこの料金で見放題。
        </p>
      )}
      <div className="mt-7">
        <PillButton href={JOIN_HREF}>おとまなびに入会する</PillButton>
      </div>
    </div>
  );
}

export default function LecturesPage() {
  return (
    <>
      <Header />
      <main className="grow bg-paper px-4 lg:px-20 pb-14 lg:pb-24">
        {/* ① イントロ */}
        <section className="mx-auto max-w-3xl pt-12 lg:pt-20 text-center [word-break:auto-phrase]">
          <p className="font-label italic text-mauve-deep text-[17px] lg:text-[20px] tracking-[0.08em]">
            Oto-Manabi Library
          </p>
          <h1 className="mt-2 text-[24px] lg:text-[38px] font-bold text-ink tracking-[0.1em] leading-relaxed text-balance">
            おとまなび限定オンライン講座
          </h1>
          <p className="mt-6 lg:mt-8 text-[18px] lg:text-[24px] font-bold text-mauve-deep leading-relaxed text-balance">
            大人になってからも、
            <br className="sm:hidden" />
            音楽を深く学ぶ喜びを。
          </p>
          <div className="mt-6 space-y-4 text-[15px] lg:text-[17px] text-ink leading-[1.9]">
            <p>
              音楽を知れば知るほど、
              <br className="sm:hidden" />
              演奏することも、聴くことも、
              <br className="sm:hidden" />
              もっと楽しくなる。
            </p>
            <p>
              おといのちオンラインでは、毎年各分野の専門家をお招きし、メンバーの皆さまのご要望をもとに、ここでしか受けられないオリジナル講座を開講しています。
            </p>
          </div>
          <ul className="mt-6 flex flex-wrap justify-center gap-2">
            {["音楽史", "楽曲分析", "身体の使い方", "メンタルトレーニング"].map(
              (topic) => (
                <li
                  key={topic}
                  className="rounded-full bg-white px-4 py-1 text-[14px] lg:text-[15px] font-bold text-mauve-deep shadow-soft"
                >
                  {topic}
                </li>
              ),
            )}
          </ul>
          <p className="mt-6 text-[15px] lg:text-[17px] text-ink leading-[1.9]">
            さまざまな角度から音楽を学び、
            <br className="sm:hidden" />
            あなたの音楽生活を
            <br className="sm:hidden" />
            より豊かなものにしてみませんか？
          </p>
        </section>

        {/* ② アーカイブ見放題を大きく */}
        <section className="mx-auto max-w-4xl mt-14 lg:mt-20">
          <div className="rounded-3xl bg-blush px-5 py-10 lg:px-12 lg:py-14 text-center [word-break:auto-phrase]">
            <h2 className="text-[21px] lg:text-[32px] font-bold text-mauve-deep tracking-[0.08em] leading-relaxed text-balance">
              過去の講座も、
              <br className="sm:hidden" />
              すべてアーカイブ見放題。
            </h2>
            <div className="mt-8 grid grid-cols-2 gap-3 lg:gap-6 max-w-2xl mx-auto">
              {[
                {
                  num: PAST_SESSION_COUNT,
                  caption: `${firstPastYear}〜${lastPastYear}年の講座`,
                },
                {
                  num: NEW_LECTURE.sessions.length,
                  caption: `${NEW_LECTURE.year}年の新講座`,
                },
              ].map((stat) => (
                <div
                  key={stat.caption}
                  className="rounded-2xl bg-white shadow-card px-2 py-5 lg:py-7"
                >
                  <p className="text-ink font-bold">
                    <span className="text-[16px] lg:text-[20px] mr-1">全</span>
                    <span className="font-label text-mauve-deep text-[52px] lg:text-[76px] leading-none">
                      {stat.num}
                    </span>
                    <span className="text-[16px] lg:text-[20px] ml-1">回</span>
                  </p>
                  <p className="mt-2 text-[13px] lg:text-[16px] text-ink-soft">
                    {stat.caption}
                  </p>
                </div>
              ))}
            </div>
            <div className="mt-8 space-y-2 text-[15px] lg:text-[17px] text-ink leading-[1.9]">
              <p>
                おとまなび会員の皆さまは、過去の限定講座もすべて、ご自身のペースで何度でもご視聴いただけます。
              </p>
              <p>
                {NEW_LECTURE.year}年の講座も開催後、順次アーカイブに追加されます。
              </p>
            </div>
          </div>
          <div className="mt-8 lg:mt-10">
            <JoinBox compact />
          </div>
        </section>

        {/* ③ 2027年の新講座（全内容を表示） */}
        <section className="mx-auto max-w-4xl mt-16 lg:mt-24">
          <Heading en="New Lecture">{NEW_LECTURE.year}年 新講座</Heading>
          <article className="mt-8 rounded-2xl bg-white shadow-card px-5 py-8 lg:px-12 lg:py-12">
            <LectureHeader
              lecture={NEW_LECTURE}
              badge={`NEW ｜ ${NEW_LECTURE.year}年開講`}
              meta={`月1回・全${NEW_LECTURE.sessions.length}回`}
            />
            <LectureIntro lecture={NEW_LECTURE} />

            <h4 className="mt-10 mb-4 text-center text-[17px] lg:text-[20px] font-bold text-ink tracking-[0.08em]">
              全{NEW_LECTURE.sessions.length}回のプログラム
            </h4>
            <div className="rounded-xl bg-paper px-5 py-5 lg:px-8 lg:py-6">
              <SessionList sessions={NEW_LECTURE.sessions} />
            </div>
            <p className="mt-2 text-right text-[13px] lg:text-[14px] text-ink-soft">
              ※これらの作品より一部抜粋して分析します
            </p>

            <h4 className="mt-10 mb-4 text-center text-[17px] lg:text-[20px] font-bold text-ink tracking-[0.08em]">
              こんな方におすすめ
            </h4>
            <ul className="mx-auto w-fit max-w-full space-y-2.5 text-[15px] lg:text-[17px] text-ink leading-relaxed [word-break:auto-phrase]">
              {NEW_LECTURE.recommend.map((r) => (
                <li key={r} className="flex items-start gap-2">
                  <span
                    aria-hidden="true"
                    className="mt-[0.2em] flex size-[1.3em] shrink-0 items-center justify-center rounded-full bg-mauve-soft text-[0.75em] text-mauve-deep"
                  >
                    ✓
                  </span>
                  <span>{r}</span>
                </li>
              ))}
            </ul>
            <p className="mt-8 text-center text-[14px] lg:text-[15px] text-ink-soft">
              リアルタイムで参加できない方も、
              <br className="sm:hidden" />
              アーカイブでご視聴いただけます。
            </p>
          </article>
        </section>

        {/* ④ 過去の講座（概要 + 開閉で全内容） */}
        <section className="mx-auto max-w-4xl mt-16 lg:mt-24">
          <Heading en="Archive Library">過去の講座</Heading>
          <p className="mt-5 text-center text-[15px] lg:text-[17px] text-ink leading-[1.9] [word-break:auto-phrase]">
            今からご入会いただく方も、
            <br className="sm:hidden" />
            これまでに開催した限定講座を
            <br className="sm:hidden" />
            すべてご視聴いただけます。
            <br />
            興味のある講座から、
            <br className="sm:hidden" />
            ご自身のペースで学びを深めてください。
          </p>
          <div className="mt-8 space-y-6 lg:space-y-8">
            {PAST_LECTURES.map((lecture) => (
              <article
                key={lecture.year}
                className="rounded-2xl bg-white shadow-card px-5 py-8 lg:px-12 lg:py-10"
              >
                <LectureHeader
                  lecture={lecture}
                  badge={`${lecture.year}年`}
                  meta={`全${lecture.sessions.length}回・アーカイブ見放題`}
                />
                <LectureIntro lecture={lecture} />
                <details className="group mt-6 rounded-xl bg-paper">
                  <summary className="relative flex cursor-pointer list-none items-center justify-center px-12 py-3.5 text-[15px] lg:text-[16px] font-bold text-mauve-deep [&::-webkit-details-marker]:hidden">
                    全{lecture.sessions.length}回の講座内容を
                    <span className="group-open:hidden">見る</span>
                    <span className="hidden group-open:inline">閉じる</span>
                    <span
                      aria-hidden="true"
                      className="absolute right-5 lg:right-7 top-1/2 -translate-y-1/2 text-[1.2em] leading-none transition-transform group-open:rotate-45"
                    >
                      ＋
                    </span>
                  </summary>
                  <div className="px-5 pb-5 lg:px-8 lg:pb-6 pt-1">
                    <SessionList sessions={lecture.sessions} />
                  </div>
                </details>
              </article>
            ))}
          </div>
        </section>

        {/* ⑤ 結び + 料金 */}
        <section className="mx-auto max-w-3xl mt-16 lg:mt-24 text-center [word-break:auto-phrase]">
          <h2 className="text-[22px] lg:text-[32px] font-bold text-mauve-deep tracking-[0.08em] leading-relaxed text-balance">
            学びたいと思ったときが、
            <br className="sm:hidden" />
            始めどき。
          </h2>
          <div className="mt-6 space-y-3 text-[15px] lg:text-[17px] text-ink leading-[1.9]">
            <p>音楽を学ぶことに、年齢や演奏歴は関係ありません。</p>
            <p>
              新しい知識に出会い、
              <br className="sm:hidden" />
              今まで知らなかった音楽の魅力に気づく。
              <br />
              その喜びを、ぜひ体験してみてください。
            </p>
          </div>
          <div className="mt-10">
            <JoinBox />
          </div>
        </section>

        <div className="text-center mt-12">
          <Link href="/" className="text-mauve-deep underline">
            Topに戻る
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
