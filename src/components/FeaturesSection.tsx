import { Fragment } from "react";

const FEATURES = [
  {
    number: "01",
    title: "つながる",
    lead: ["音楽が好き、という共通点から。"],
    body: [
      "年齢や住んでいる場所を越えて、音楽について語り合い、励まし合える仲間と出会えます。",
      "時には、音楽以外の話で盛り上がることも。",
      "音楽をきっかけに生まれたつながりが、やがてお互いの人生をも豊かに彩っていきます。",
    ],
    panelClass: "bg-blush",
  },
  {
    number: "02",
    title: "学ぶ",
    lead: ["知るほどに、", "音楽はもっと面白くなる。"],
    body: [
      "ここでしか受けられないプロの講師による講座や、音楽鑑賞会を通じて、一人では得にくい学びや新しい視点に出会えます。",
    ],
    panelClass: "bg-sand",
  },
  {
    number: "03",
    title: "奏でる",
    lead: ["上手に弾くことだけが、", "音楽の楽しさではない。"],
    body: [
      "練習報告やチャレンジ企画、演奏交流会を通じて、それぞれの目標に向かって音楽を楽しめます。",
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

        <ul className="grid grid-cols-1 xl:grid-cols-3 gap-4 xl:gap-6 [word-break:auto-phrase]">
          {FEATURES.map((feature) => (
            <li
              key={feature.number}
              className={`${feature.panelClass} rounded-2xl px-5 py-7 lg:px-6 lg:py-9 text-center text-ink`}
            >
              <div className="font-label italic text-mauve text-[28px] lg:text-[34px] leading-none">
                {feature.number}
              </div>
              <h4 className="mt-2 text-[20px] lg:text-[26px] font-bold tracking-[0.2em]">
                {feature.title}
              </h4>
              <div aria-hidden="true" className="mx-auto my-4 w-10 h-px bg-gold" />
              <p className="text-[14px] lg:text-[16px] font-bold text-mauve-deep leading-relaxed">
                {/* 読点で改行する */}
                {feature.lead.map((part, i) => (
                  <Fragment key={part}>
                    {i > 0 && <br />}
                    {part}
                  </Fragment>
                ))}
              </p>
              <div className="mt-3 space-y-3 text-[13px] lg:text-[15px] leading-loose text-balance">
                {feature.body.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
