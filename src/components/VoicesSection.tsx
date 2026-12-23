import { Fragment } from "react";

// メンバーの声。増やすときはこの配列に追加する
// body: 段落の配列。各段落は「行」の配列で、行ごとに改行する（狭い画面ではさらに自動で折り返す）
// "\u2060" はその位置で改行させないための目印
const VOICES = [
  {
    headline: "心和む場であると同時に、とても貴重で心強い存在。",
    body: [
      [
        "メンバーの皆さんもとても前向きで、いろんな知識を教えてくださったり、",
        "素敵な演奏動画をアップしてくださるので、",
        "コミュニティを覗くといつも元気をもらえ、やる\u2060気がわいてきます。",
      ],
      [
        "大人ピアノ再開組の私にとって、",
        "心和む場であると同時に、とても貴重で心強い存在でもあります。",
      ],
    ],
    source: {
      who: "おとまなびメンバー",
      // 行ごとに改行して表示
      noteLines: ["（大人になってからピアノを再開）", "いただいたご感想より一部抜粋"],
    },
  },
];

export function VoicesSection() {
  return (
    <section className="mb-8">
      <div className="bg-white rounded-2xl shadow-card p-6 lg:p-10">
        <h3 className="text-center text-ink mb-6 lg:mb-10">
          <div className="text-[20px] lg:text-[32px] font-bold tracking-[0.12em]">
            メンバーの皆さまの声
          </div>
          <div className="section-subtitle">Members&apos; Voices</div>
        </h3>

        <div className="mx-auto max-w-3xl space-y-6 [word-break:auto-phrase]">
          {VOICES.map((voice) => (
            <figure
              key={voice.headline}
              className="relative bg-blush rounded-2xl px-6 pt-10 pb-7 lg:px-12 lg:pt-14 lg:pb-10 text-ink"
            >
              {/* 大きな引用符（飾り） */}
              <span
                aria-hidden="true"
                className="absolute left-4 top-1 lg:left-7 lg:top-2 font-label text-mauve/40 text-[72px] lg:text-[96px] leading-none"
              >
                “
              </span>

              <blockquote>
                <p className="text-center text-[17px] lg:text-[22px] font-bold text-mauve-deep leading-relaxed text-balance">
                  {voice.headline}
                </p>
                <div
                  aria-hidden="true"
                  className="mx-auto my-5 lg:my-6 w-10 h-px bg-gold"
                />
                <div className="space-y-4 text-[15px] lg:text-[16px] leading-loose">
                  {voice.body.map((lines) => (
                    <p key={lines.join("")}>
                      {lines.map((line, i) => (
                        <Fragment key={line}>
                          {i > 0 && <br />}
                          {line}
                        </Fragment>
                      ))}
                    </p>
                  ))}
                </div>
              </blockquote>

              <figcaption className="mt-6 lg:mt-8 text-right text-[14px] text-ink-soft">
                — {voice.source.who}
                {/* 「／」のあとはスマホのみ改行（PCは続けて表示） */}
                <span> ／ </span>
                <br className="lg:hidden" />
                {voice.source.noteLines.map((line, i) => (
                  <Fragment key={line}>
                    {i > 0 && <br />}
                    {line}
                  </Fragment>
                ))}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
