import { Fragment } from "react";

/** 行頭にこれが付いた行は、スマホ・タブレット（lg 未満）のときだけ改行する */
const SP = "sp:";

// About の本文。配列の要素ごとに改行する（中央揃えなので、意味の切れ目で区切る）
const ABOUT_PARAGRAPHS = [
  ["音楽が好きという気持ちに、", "年齢も、性別も、", "sp:演奏歴も関係ありません。"],
  [
    "おといのちオンラインは、",
    "sp:クラシック音楽を愛する人々が出会い、",
    "互いの個性や価値観を尊重しながら、",
    "音楽の楽しさを分かち合える",
    "sp:会員制コミュニティです。",
  ],
  [
    "日々の練習で感じた小さな喜びや発見、",
    "sp:大好きな作品への想い、",
    "ときには練習の悩みや本番前の不安も。",
  ],
  [
    "気軽に語り合い、",
    "sp:励まし合える仲間がいることで、",
    "いつもの音楽生活が",
    "sp:少しずつ豊かになっていきます。",
  ],
  ["積極的に交流するのも、", "仲間の投稿を眺めながら", "sp:自分のペースで楽しむのも自由です。"],
  ["誰もが安心して音楽を楽しめる、", "日本一平和で優しい", "sp:音楽コミュニティを目指しています。"],
];

const CONCERNS = [
  "身近にクラシック音楽について語り合える仲間がいない",
  "ひとりで練習していると、モチベーションが続かない",
  "大人になってから音楽を学ぶ機会が少ない",
  "練習や演奏について、気軽に相談できる相手がほしい",
  "演奏動画を共有したいけれど、公開SNSには抵抗がある",
  "音楽史や作品について、もっと深く知りたい",
  "大好きな音楽を通じて、人とのつながりを広げたい",
];

export function NewsSection() {
  return (
    <section className="mb-8">
      {/* こんなことはありませんか？ */}
      {/* 少しヒーローに重ねて、上に浮かせる */}
      <div className="relative z-10 -mt-8 lg:-mt-16 bg-white rounded-2xl shadow-card p-6 lg:p-10">
        <h3 className="text-center text-ink mb-6 lg:mb-8">
          <div className="text-[20px] lg:text-[32px] font-bold tracking-[0.12em]">
            こんなことは ありませんか？
          </div>
          <div className="section-subtitle">For Music Lovers</div>
        </h3>
        <ul className="mx-auto w-fit max-w-full [word-break:auto-phrase] space-y-3 lg:space-y-4 text-[15px] lg:text-[18px] text-ink leading-relaxed">
          {CONCERNS.map((concern) => (
            <li key={concern} className="flex items-start gap-3">
              <span
                aria-hidden="true"
                className="mt-[0.2em] flex size-[1.3em] shrink-0 items-center justify-center rounded-full bg-sand text-[0.75em] font-bold text-ink"
              >
                ✓
              </span>
              <span>{concern}</span>
            </li>
          ))}
        </ul>
        <div className="mt-8 lg:mt-10 text-center text-ink leading-loose">
          <p className="text-[15px] lg:text-[18px]">ひとつでも当てはまる方へ。</p>
          <p className="mt-3 lg:mt-4 text-[18px] lg:text-[26px] font-bold text-mauve-deep leading-[1.9] tracking-[0.08em]">
            {/* 3つのまとまりの途中では改行せず、折り返すときはまとまりの切れ目で改行する */}
            <span className="inline-block">おといのちオンラインで、</span>
            <br className="sm:hidden" />
            <span className="inline-block">
              {/* マーカー風の下線 */}
              <span className="text-[1.15em] bg-[linear-gradient(transparent_62%,var(--color-sand)_62%)] px-1">
                音楽のある日々
              </span>
              を
            </span>
            <br className="sm:hidden" />
            <span className="inline-block">もっと楽しんでみませんか？</span>
          </p>
        </div>
      </div>

      {/* About */}
      <div className="mt-10 bg-white rounded-2xl shadow-card p-6 lg:p-10">
        <h3
          id="about"
          className="text-center text-ink mb-6 lg:mb-8 scroll-mt-20"
        >
          <div className="text-[20px] lg:text-[32px] font-bold tracking-[0.12em]">
            おといのちオンラインとは
          </div>
          <div className="section-subtitle">About</div>
        </h3>
        <div className="text-center text-[15px] lg:text-[18px] text-ink leading-loose space-y-5 lg:space-y-6 [word-break:auto-phrase]">
          {ABOUT_PARAGRAPHS.map((lines) => (
            <p key={lines.join("")}>
              {lines.map((line, i) => (
                <Fragment key={line}>
                  {i > 0 && <br className={line.startsWith(SP) ? "lg:hidden" : undefined} />}
                  {line.replace(SP, "")}
                </Fragment>
              ))}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}
