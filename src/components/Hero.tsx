import Image from "next/image";

const STAFF_LINES = [10, 30, 50, 70, 90];

// スマホは最初の4つ（写真のまわり）。パソコン（lg 以上）は画面幅いっぱい（最大1400px）に広げ、
// lgOnly の2つを足して6つにする。左は上・下・上（内側）、右は下・上・下（内側）と互い違いに置き、
// 各側にモーヴ・ゴールド・淡いピンクを1つずつ置く。
const NOTES = [
  // 左
  { char: "♪", className: "left-[6%] top-[8%] lg:left-[8%] lg:top-[12%] text-[30px] lg:text-[44px] text-mauve", delay: "0s" },
  { char: "♩", className: "left-[6%] top-[58%] lg:left-[20%] lg:top-[62%] text-[24px] lg:text-[34px] text-gold", delay: "1.2s" },
  { char: "♫", className: "hidden lg:block lg:left-[32%] lg:top-[4%] lg:text-[34px] text-mauve-soft", delay: "2.4s" },
  // 右
  { char: "♫", className: "right-[18%] top-[2%] lg:right-[8%] lg:top-[68%] text-[28px] lg:text-[40px] text-mauve-soft", delay: "0.6s" },
  { char: "♪", className: "right-[6%] top-[48%] lg:right-[20%] lg:top-[16%] text-[24px] lg:text-[36px] text-mauve", delay: "1.8s" },
  { char: "♩", className: "hidden lg:block lg:right-[32%] lg:top-[78%] lg:text-[32px] text-gold", delay: "3s" },
];

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-ivory">
      <div className="max-w-5xl mx-auto px-6 pt-10 lg:pt-16 pb-16 lg:pb-24 text-center">
        <p className="fade-up font-label text-mauve-deep text-[12px] lg:text-[14px] tracking-[0.35em] uppercase">
          For Classical Music Lovers
        </p>

        {/* 五線譜の上にのる楕円の写真 */}
        <div className="relative mt-8 lg:mt-10">
          <svg
            aria-hidden="true"
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-screen h-[96px] lg:h-[132px] -z-10"
            viewBox="0 0 1000 100"
            preserveAspectRatio="none"
          >
            {STAFF_LINES.map((y, i) => (
              <line
                key={y}
                x1="0"
                x2="1000"
                y1={y}
                y2={y}
                vectorEffect="non-scaling-stroke"
                className="staff-line stroke-staff"
                strokeWidth={1}
                style={{ animationDelay: `${i * 0.12}s` }}
              />
            ))}
          </svg>

          <div aria-hidden="true" className="absolute inset-0 -z-10 max-w-3xl mx-auto lg:max-w-none lg:mx-0 lg:left-1/2 lg:right-auto lg:w-[min(100vw,1400px)] lg:-translate-x-1/2">
            {NOTES.map((note, i) => (
              <span
                key={i}
                className={`float-note absolute font-label ${note.className}`}
                style={{ animationDelay: note.delay }}
              >
                {note.char}
              </span>
            ))}
          </div>

          {/* ロゴは背景が透過しているので、切り抜きや枠は付けずそのまま置く */}
          <div
            className="fade-up relative mx-auto w-[230px] lg:w-[310px] aspect-square drop-shadow-[0_6px_16px_rgba(72,60,64,0.12)]"
            style={{ animationDelay: "0.4s" }}
          >
            <Image
              src="/images/otoinochi-logo.png"
              alt="おといのちオンライン ロゴ"
              fill
              priority
              sizes="(min-width: 1024px) 310px, 230px"
              className="object-contain"
            />
          </div>
        </div>

        <h1 className="mt-10 lg:mt-12">
          <span
            className="fade-up block font-label italic font-light text-mauve text-[44px] sm:text-[56px] lg:text-[76px] leading-none tracking-[0.01em]"
            style={{ animationDelay: "0.6s" }}
          >
            Oto Inochi Online
          </span>
          <span
            className="fade-up block mt-4 lg:mt-5 text-ink text-[17px] lg:text-[22px] font-medium tracking-[0.3em]"
            style={{ animationDelay: "0.75s" }}
          >
            おといのちオンライン
          </span>
        </h1>

        {/* タイトルと紹介文の区切り線 */}
        <div
          aria-hidden="true"
          className="fade-up mx-auto mt-7 lg:mt-9 w-16 lg:w-24 h-px bg-gold"
          style={{ animationDelay: "0.8s" }}
        />

        <div
          className="fade-up mt-7 lg:mt-9 space-y-5 lg:space-y-6 text-ink text-[13px] lg:text-[15px] leading-[2.2] tracking-[0.08em] text-center"
          style={{ animationDelay: "0.9s" }}
        >
          <p className="text-[18px] lg:text-[24px] font-bold leading-[1.9] tracking-[0.12em]">
            音楽は楽しい。
            <br />
            仲間がいると、もっと楽しい。
          </p>
          <p>学ぶこと、奏でること、語り合うこと。</p>
          <p>
            おといのちオンラインは、
            <br />
            クラシック音楽を愛する大人が集い、
            <br />
            音楽のある日々を
            <br className="sm:hidden" />
            もっと豊かにするコミュニティです。
          </p>
        </div>
      </div>
    </section>
  );
}
