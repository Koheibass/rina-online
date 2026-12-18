import { Fragment } from "react";
import Image from "next/image";

/*
 * 説明文の行データの書き方
 *   段落ごとの配列 → 各段落は「行」の配列。行の前で改行する。
 *   行頭に "sp:" … 幅 1280px（xl）未満のときだけ改行（広い画面では前の行とつなげる）
 *   行頭に "pc:" … 幅 1280px（xl）以上のときだけ改行
 *   どちらも付けない行は常に改行
 * 広い画面では、文字がイラストの高さに収まるよう1行を長めにしている。
 */
function LineBreak({ line }: { line: string }) {
  if (line.startsWith("sp:")) return <br className="xl:hidden" />;
  if (line.startsWith("pc:")) return <br className="hidden xl:inline" />;
  return <br />;
}
const lineText = (line: string) => line.replace(/^(sp|pc):/, "");

const FEATURES = [
  {
    number: "01",
    title: "つながる",
    image: { src: "/images/features/connect.png", alt: "テーブルを囲んで楽譜を広げ、お茶を飲みながら語り合う大人たち" },
    lead: ["音楽が好き、という共通点から。"],
    body: [
      ["年齢や住んでいる場所を越えて、", "sp:音楽について語り合い、", "励まし合える仲間と出会えます。"],
      ["時には、", "sp:音楽以外の話で盛り上がることも。"],
      ["音楽をきっかけに生まれた", "sp:つながりが、", "pc:やがてお互いの", "sp:人生をも豊かに彩っていきます。"],
    ],
    panelClass: "bg-blush",
  },
  {
    number: "02",
    title: "学ぶ",
    image: { src: "/images/features/learn.png", alt: "講師が楽譜を指さしながら説明し、二人が聞き入っている様子" },
    lead: ["知るほどに、", "音楽はもっと面白くなる。"],
    body: [
      [
        "ここでしか受けられない",
        "sp:プロの講師による講座や、",
        "楽曲解説付きの音楽鑑賞会を通じて、",
        "一人では得にくい学びや",
        "sp:新しい視点に出会えます。",
      ],
    ],
    panelClass: "bg-sand",
  },
  {
    number: "03",
    title: "奏でる",
    image: { src: "/images/features/play.png", alt: "ピアノとチェロで合奏する二人" },
    lead: ["上手に弾くことだけが、", "音楽の楽しさではない。"],
    body: [
      [
        "チャレンジ企画や",
        "sp:オンライン発表会、",
        "pc:オフラインでの",
        "sp:弾き合い交流会を通じて、",
        "それぞれの目標に向かって",
        "sp:音楽を楽しめます。",
      ],
    ],
    panelClass: "bg-ivory",
  },
];

export function FeaturesSection() {
  return (
    <section className="mb-8">
      <div className="bg-white rounded-2xl shadow-card p-6 lg:p-10">
        <h3 className="text-center text-ink mb-6 lg:mb-8">
          <div className="text-[20px] lg:text-[32px] font-bold tracking-[0.12em]">
            おといのちオンライン
            <br className="sm:hidden" />
            <span className="hidden sm:inline"> </span>
            3つの魅力
          </div>
          <div className="section-subtitle">Our Features</div>
        </h3>

        {/* 1項目1行。sm 以上はイラストを左・文字を右に並べ、スマホはイラストの下に文字 */}
        <ul className="mx-auto max-w-4xl space-y-4 lg:space-y-6 [word-break:auto-phrase]">
          {FEATURES.map((feature) => (
            <li
              key={feature.number}
              className={`${feature.panelClass} rounded-2xl p-5 lg:p-8 text-ink grid grid-cols-1 sm:grid-cols-[220px_1fr] lg:grid-cols-[320px_1fr] items-center gap-5 sm:gap-8 lg:gap-12`}
            >
              <div className="relative mx-auto w-full max-w-[280px] sm:max-w-none aspect-square overflow-hidden rounded-xl">
                <Image
                  src={feature.image.src}
                  alt={feature.image.alt}
                  fill
                  sizes="(min-width: 1024px) 320px, (min-width: 640px) 220px, 280px"
                  className="object-cover"
                />
              </div>
              <div className="text-center sm:text-left">
                {/* 広い画面では番号と見出しを横に並べて高さを詰める */}
                <div className="xl:flex xl:items-baseline xl:gap-4">
                  <div className="font-label italic text-mauve text-[28px] lg:text-[34px] leading-none">
                    {feature.number}
                  </div>
                  <h4 className="mt-2 xl:mt-0 text-[20px] lg:text-[26px] font-bold tracking-[0.2em]">
                    {feature.title}
                  </h4>
                </div>
                <div aria-hidden="true" className="mx-auto sm:mx-0 my-4 w-10 h-px bg-gold" />
                <p className="text-[14px] lg:text-[16px] font-bold text-mauve-deep leading-relaxed">
                  {/* 読点で改行する（広い画面は1行） */}
                  {feature.lead.map((part, i) => (
                    <Fragment key={part}>
                      {i > 0 && <br className="xl:hidden" />}
                      {part}
                    </Fragment>
                  ))}
                </p>
                {/* 説明文（改行ルールはファイル先頭のコメント参照） */}
                <div className="mt-3 space-y-3 text-[13px] lg:text-[15px] leading-loose lg:leading-[1.9]">
                  {feature.body.map((lines) => (
                    <p key={lines.join("")}>
                      {lines.map((line, i) => (
                        <Fragment key={line}>
                          {i > 0 && <LineBreak line={line} />}
                          {lineText(line)}
                        </Fragment>
                      ))}
                    </p>
                  ))}
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
