"use client";

import { useEffect, useRef, useState } from "react";

/**
 * 画面内にスクロールしてきたら、文字を少しだけ大きくする（一度だけ）。
 * font-size を変えるので、拡大しても文字がはみ出さずに折り返される。
 */
export function GrowOnScroll({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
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
    <span
      ref={ref}
      className={`${className} transition-[font-size] duration-700 ease-out motion-reduce:transition-none ${visible ? "text-[1.08em]" : "text-[1em]"}`}
    >
      {children}
    </span>
  );
}
