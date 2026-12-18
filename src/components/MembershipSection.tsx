import { PillButton } from "./PillButton";
import { PriceBox } from "./PriceBox";
import { COURSES, EXTERNAL_LINKS } from "@/lib/constants";

// おとまなびコースでできること（note は小さく添える補足）
const BENEFITS: { text: string; note?: string }[] = [
  { text: "雑談、日記などを通じたメンバー同士（オーナー含む）の交流" },
  { text: "プロの講師による毎月の講座" },
  { text: "オンライン交流会" },
  { text: "過去講座動画アーカイブ全て見放題" },
  { text: "ピアニスト赤星里奈への質問" },
  { text: "演奏のヒントになる赤星里奈コラム" },
  { text: "楽曲解説付き音楽鑑賞会、全アーカイブ" },
  {
    text: "オフ会・演奏交流会への参加権",
    note: "東京、大阪で開催／別途参加費",
  },
  { text: "赤星里奈の個人レッスン", note: "別途レッスン料" },
];

export function MembershipSection() {
  const course = COURSES.otoManabi;
  return (
    <section className="mb-8">
      <div className="bg-white rounded-2xl shadow-card p-6 lg:p-10">
        <h3
          id="membership"
          className="text-center text-ink mb-6 lg:mb-10 scroll-mt-20"
        >
          <div className="text-[20px] lg:text-[32px] font-bold tracking-[0.12em]">
            コース・料金
          </div>
          <div className="section-subtitle">Membership</div>
        </h3>

        <div className="mx-auto max-w-2xl overflow-hidden rounded-2xl bg-paper ring-1 ring-line text-ink">
          {/* コース名と料金 */}
          <div className="bg-sand px-6 py-6 lg:py-8 text-center">
            <h4 className="text-[18px] lg:text-[24px] font-bold tracking-[0.15em]">
              {course.name}
            </h4>
            <p className="mt-2 font-extrabold text-[32px] lg:text-[44px] leading-none text-mauve-deep">
              {course.price}
              <span className="ml-1 text-[14px] lg:text-[18px] font-bold text-ink">
                {course.priceUnit}
              </span>
            </p>
          </div>

          {/* できること */}
          <ul className="px-6 py-6 lg:px-10 lg:py-8 space-y-3 text-[13px] lg:text-[16px] leading-relaxed [word-break:auto-phrase]">
            {BENEFITS.map((item) => (
              <li key={item.text} className="flex items-start gap-3">
                <span
                  aria-hidden="true"
                  className="mt-[0.2em] flex size-[1.3em] shrink-0 items-center justify-center rounded-full bg-mauve-soft text-[0.75em] font-bold text-mauve-deep"
                >
                  ✓
                </span>
                <span>
                  {item.text}
                  {item.note && (
                    <span className="ml-1 text-[0.85em] text-ink-soft">
                      （{item.note}）
                    </span>
                  )}
                </span>
              </li>
            ))}
          </ul>

          {/* 入会ボタン（入会までの流れへ） */}
          <div className="px-4 sm:px-6 pb-8 lg:pb-10 text-center">
            <PillButton href="#join">おとまなびに入会する</PillButton>
            <p className="mt-4 text-[12px] lg:text-[14px] text-ink-soft">
              初心者・独学の方も歓迎いたします。
            </p>
          </div>
        </div>

        {/* おとなかまコース（新規受付停止中の表示だけ残す） */}
        <div className="mx-auto max-w-2xl">
          <PriceBox
            planName={COURSES.otoNakama.planName}
            price={COURSES.otoNakama.price}
            priceUnit={COURSES.otoNakama.priceUnit}
            buttonHref={EXTERNAL_LINKS.squareOtoNakama}
            buttonText="入会する"
            external
            closed={!COURSES.otoNakama.acceptingNewMembers}
          />
        </div>
      </div>
    </section>
  );
}
