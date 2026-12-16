import Image from "next/image";

const STAFF_LINES = [10, 30, 50, 70, 90];

const NOTES = [
  { char: "♪", className: "left-[6%] top-[8%] text-[30px] lg:text-[44px] text-mauve", delay: "0s" },
  { char: "♩", className: "left-[20%] top-[52%] text-[24px] lg:text-[34px] text-staff", delay: "1.2s" },
  { char: "♫", className: "right-[18%] top-[2%] text-[28px] lg:text-[40px] text-mauve-soft", delay: "0.6s" },
  { char: "♪", className: "right-[6%] top-[48%] text-[24px] lg:text-[36px] text-mauve", delay: "1.8s" },
];

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-ivory">
      <div className="max-w-5xl mx-auto px-6 pt-10 lg:pt-16 pb-16 lg:pb-24 text-center">
        <p className="fade-up font-label text-mauve text-[12px] lg:text-[14px] tracking-[0.35em] uppercase">
          Classical Music Community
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

          <div aria-hidden="true" className="absolute inset-0 -z-10 max-w-3xl mx-auto">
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

          <div
            className="fade-up relative mx-auto w-[190px] lg:w-[250px] aspect-[4/5] rounded-[50%] overflow-hidden ring-8 ring-ivory shadow-card"
            style={{ animationDelay: "0.4s" }}
          >
            <Image
              src="/images/biography.webp"
              alt="おといのちオンライン オーナー 赤星里奈"
              fill
              priority
              sizes="(min-width: 1024px) 250px, 190px"
              className="object-cover object-[50%_22%]"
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

        <p
          className="fade-up mt-7 lg:mt-9 text-ink text-[13px] lg:text-[15px] leading-[2.2] tracking-[0.08em] text-left sm:text-center"
          style={{ animationDelay: "0.9s" }}
        >
          クラシック音楽愛好家のためのコミュニティです。
          <br className="hidden sm:inline" />
          オンラインでの交流がメインの「おとなかま」コースと、
          <br className="hidden sm:inline" />
          オフラインでの交流に加えて学びを深める「おとまなび」コースがあります。
        </p>
      </div>
    </section>
  );
}
