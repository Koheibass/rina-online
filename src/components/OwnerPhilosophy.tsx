import Image from "next/image";

// 写真の横に置く前半（音大時代の思い出 → 気づき）
// 各段落は「行」の配列。スマホでは行ごとに改行し、写真と横並びになる幅（md以上）では続けて表示する
const STORY = [
  [
    "音楽大学時代、",
    "仲間と集まっては弾き合い会をし、",
    "音楽について語り合い、",
    "ときには音楽とは",
    "全く関係のない話で盛り上がる。",
  ],
  [
    "そんな時間が、わたしにとって",
    "かけがえのないものであり、",
    "自分自身を大きく",
    "成長させてくれました。",
  ],
  [
    "わたしがこれまで音楽を",
    "続けてこられたのも、",
    "いつもそばに音楽仲間が",
    "いてくれたからだと思っています。",
  ],
  [
    "一方、YouTubeでの",
    "発信活動を通じて、",
    "多くのクラシック音楽愛好家の",
    "皆さまと出会う中で、",
    "あることに気がつきました。",
  ],
  [
    "それは、大人になってから、",
    "クラシック音楽について",
    "気軽に語り合える仲間と",
    "出会う機会が、",
    "意外と少ないということです。",
  ],
];

// 結びの部分（スマホは左寄せ、PCは中央揃え）
const CLOSING = [
  ["音楽の楽しみ方は、人それぞれ。"],
  [
    "演奏することが好きな方も、",
    "聴くことが好きな方も、",
    "もっと深く学んでみたい方も。",
  ],
  [
    "音楽が好きという気持ちを大切にしながら、",
    "それぞれの個性を尊重し、",
    "温かくつながれる場所でありたいと思っています。",
  ],
  [
    "皆さまとの新しい出会いが、",
    "音楽のある人生に、",
    "さらなる彩りを添えられますように。",
  ],
];

export function OwnerPhilosophy() {
  return (
    <section className="mb-8">
      <div className="bg-white rounded-2xl shadow-card p-6 lg:p-10">
        <h3
          id="thought"
          className="text-center text-ink mb-4 lg:mb-6 scroll-mt-20"
        >
          <div className="text-[20px] lg:text-[32px] font-bold tracking-[0.12em]">
            開設に込めた想い
          </div>
          <div className="section-subtitle">Philosophy</div>
        </h3>
        <p className="text-center text-[15px] lg:text-[20px] font-bold text-mauve-deep mb-8 lg:mb-12 [word-break:auto-phrase]">
          大人になってからも、
          <br className="sm:hidden" />
          音楽仲間と過ごすあの時間を。
        </p>

        <div className="mx-auto max-w-4xl text-ink [word-break:auto-phrase]">
          {/* 写真 ＋ 前半 */}
          <div className="grid grid-cols-1 md:grid-cols-[260px_1fr] lg:grid-cols-[320px_1fr] gap-6 lg:gap-12 items-center">
            <div className="relative mx-auto w-full max-w-[300px] md:max-w-none aspect-[4/5] overflow-hidden rounded-2xl shadow-card">
              <Image
                src="/images/biography.webp"
                alt="おといのちオンライン代表 赤星里奈"
                fill
                sizes="(min-width: 1024px) 320px, (min-width: 768px) 260px, 300px"
                className="object-cover object-[50%_25%]"
              />
            </div>
            <div className="space-y-4 lg:space-y-5 text-[15px] lg:text-[16px] leading-loose">
              {STORY.map((lines) => (
                <p key={lines.join("")}>
                  {lines.map((line, i) => (
                    <span key={line}>
                      {i > 0 && <br className="md:hidden" />}
                      {line}
                    </span>
                  ))}
                </p>
              ))}
            </div>
          </div>

          {/* 想いの核心（線で挟んで目立たせる） */}
          <div className="mx-auto mt-10 lg:mt-14 max-w-xl text-center [word-break:auto-phrase]">
            <div
              aria-hidden="true"
              className="mx-auto mb-6 lg:mb-8 w-16 h-px bg-gold"
            />
            <p className="text-[17px] lg:text-[24px] font-bold text-mauve-deep leading-relaxed">
              だったら、
              <br />
              そんな場所を自分で作りたい。
            </p>
            <p className="mt-3 lg:mt-4 text-[15px] lg:text-[16px] leading-loose">
              そうして生まれたのが、
              <br />
              おといのちオンラインです。
            </p>
            <div
              aria-hidden="true"
              className="mx-auto mt-6 lg:mt-8 w-16 h-px bg-gold"
            />
          </div>

          {/* 結び（スマホは本文と同じ左寄せ、PCは中央揃え） */}
          <div className="mt-10 lg:mt-14 space-y-5 lg:space-y-6 text-left lg:text-center text-[15px] lg:text-[16px] leading-loose">
            {CLOSING.map((lines) => (
              <p key={lines.join("")}>
                {lines.map((line, i) => (
                  <span key={line}>
                    {i > 0 && <br />}
                    {line}
                  </span>
                ))}
              </p>
            ))}
          </div>

          {/* 署名 */}
          <div className="mt-10 lg:mt-14 text-right">
            <div className="text-[14px] text-ink-soft">
              おといのちオンライン代表
            </div>
            <div className="mt-1 text-[20px] lg:text-[26px] font-bold tracking-[0.2em]">
              赤星 里奈
            </div>
            <div className="font-label italic text-mauve-deep text-[16px] lg:text-[18px]">
              Rina Akaboshi
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
