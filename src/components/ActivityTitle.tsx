"use client";

import { useEffect, useRef, useState } from "react";

/**
 * 活動内容のタイトル。画面内にスクロールしてきたら（一度だけ）
 * - ♪ がふわふわ揺れ始める（ヒーローの音符と同じ float-note）
 * - タイトルの文字が少しだけ大きくなる（font-size を変えるので、はみ出さずに折り返される）
 */
export function ActivityTitle({
  children,
  noteClass,
  underlineClass,
}: {
  children: React.ReactNode;
  /** ♪ の色 */
  noteClass: string;
  /** タイトルの下線の色 */
  underlineClass: string;
}) {
  const ref = useRef<HTMLHeadingElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      // 画面の下から2割ほど入ったところで発火
      { rootMargin: "0px 0px -20% 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <h5
      ref={ref}
      className="flex items-start gap-2 text-[16px] lg:text-[19px] font-bold leading-[1.8] mb-3 lg:mb-4"
    >
      <span
        aria-hidden="true"
        className={`${noteClass} shrink-0 ${visible ? "float-note" : ""}`}
        style={{ animationDuration: "2.4s" }}
      >
        ♪
      </span>
      <span
        className={`${underlineClass} underline decoration-2 underline-offset-[6px] transition-[font-size] duration-700 ease-out motion-reduce:transition-none ${visible ? "text-[1.08em]" : "text-[1em]"}`}
      >
        {children}
      </span>
    </h5>
  );
}
