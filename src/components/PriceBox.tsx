import { PillButton } from "./PillButton";

interface PriceBoxProps {
  planName: string;
  price: string;
  priceUnit: string;
  buttonHref: string;
  buttonText: string;
  external?: boolean;
  /** 新規受付停止中なら true。ボタンを無効にし、停止のお知らせを表示する */
  closed?: boolean;
  /**
   * コース名の上に出す目立つラベル（closed のときは「新規受付停止中」が優先）。
   * 配列の区切りでだけ折り返す（幅が足りないとき、意味の切れ目で2行になる）
   */
  badge?: string[];
}

export function PriceBox({
  planName,
  price,
  priceUnit,
  buttonHref,
  buttonText,
  external = false,
  closed = false,
  badge,
}: PriceBoxProps) {
  return (
    <div className="px-4 lg:px-8 py-6 my-8 text-ink bg-ivory rounded-2xl shadow-card">
      {!closed && badge && (
        <div className="text-center mb-3">
          <span className="inline-block max-w-full text-[13px] lg:text-sm font-bold text-white bg-mauve-deep px-4 py-1 rounded-2xl tracking-[0.06em] leading-relaxed">
            {badge.map((part) => (
              <span key={part} className="inline-block">
                {part}
              </span>
            ))}
          </span>
        </div>
      )}
      {closed && (
        <div className="text-center mb-3">
          <span className="inline-block text-[13px] lg:text-sm font-bold text-white bg-ink-soft px-4 py-1 rounded-full tracking-[0.1em]">
            新規受付停止中
          </span>
        </div>
      )}
      <h2
        className={`text-[17px] md:text-[22px] lg:text-[30px] text-center ${closed ? "text-ink-soft" : ""}`}
      >
        {planName}
        <div className="text-2xl md:text-3xl lg:text-[40px] font-extrabold">
          {price}
          <small>
            <small>{priceUnit}</small>
          </small>
        </div>
      </h2>
      {/* 料金とボタンの間を空ける */}
      <div className="mt-5 lg:mt-7 text-center">
        {closed ? (
          <>
            <span
              aria-disabled="true"
              className="inline-block text-white bg-ink-soft/60 px-8 lg:px-16 py-2.5 lg:py-3 rounded-full font-medium tracking-[0.15em] cursor-not-allowed select-none"
            >
              受付停止中
            </span>
            <p className="mt-3 text-[14px] lg:text-sm text-ink leading-relaxed [word-break:auto-phrase] text-balance">
              現在、こちらのコースは新規のご入会受付を停止しております。
              <br />
              既にご入会中の方は引き続きご利用いただけます。
            </p>
          </>
        ) : (
          <PillButton href={buttonHref} external={external}>
            {buttonText}
          </PillButton>
        )}
      </div>
    </div>
  );
}
