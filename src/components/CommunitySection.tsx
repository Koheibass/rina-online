"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

const PHOTOS = [
  {
    src: "/images/community/hikimanabi.webp",
    caption: "ピアノスタジオリュバンにて行われる“弾きまなび会”",
    alt: "ピアノの前でピースサインをする4人のメンバー",
  },
  {
    src: "/images/community/two-pianos.webp",
    caption: "2台ピアノにチャレンジ！オフ会",
    alt: "2台のグランドピアノで合奏するメンバー",
  },
  {
    src: "/images/community/2nd-anniversary.webp",
    caption: "開設2周年記念交流会",
    alt: "ピアノのある会場で集合写真を撮るメンバーたち",
  },
  {
    src: "/images/community/osaka-hikiai.webp",
    caption: "大阪弾き合い交流会",
    alt: "ピアノのある会場でピースサインをするメンバーたち",
  },
  {
    src: "/images/community/osaka-christmas-2.webp",
    caption: "大阪クリスマス弾き合い＆交流会",
    alt: "お菓子が並んだテーブルを囲んで笑顔を見せるメンバーたち",
  },
  {
    src: "/images/community/tokyo-christmas.webp",
    caption: "東京クリスマス弾き合い＆交流会",
    alt: "飲み物とお菓子が並んだテーブルを囲んで笑顔を見せるメンバーたち",
  },
];

/*
 * 無限ループのカルーセル
 * - 並びは [最後の複製, 1, 2, …, 最後, 1枚目の複製]。pos はこの並びでの位置（本物は 1〜N）。
 * - 並び全体を transform で横に動かす（ブラウザのスクロール機能には頼らない）。
 * - 複製まで動いたら、アニメーションの終わりに見た目を変えずに本物の同じ写真へ瞬時に戻す。
 * - スワイプは指（またはマウス）の移動量で判定する。縦スクロールはそのままブラウザに任せる。
 */
const N = PHOTOS.length;
const SLIDES = [PHOTOS[N - 1], ...PHOTOS, PHOTOS[0]];
const DURATION_MS = 450;
const SWIPE_THRESHOLD_PX = 40;

export function CommunitySection() {
  const [pos, setPos] = useState(1);
  const [animate, setAnimate] = useState(false);
  const [dragPx, setDragPx] = useState(0);
  const moving = useRef(false);
  const drag = useRef<{
    x: number;
    y: number;
    id: number;
    horizontal: boolean | null;
  } | null>(null);
  const settleTimer = useRef<ReturnType<typeof setTimeout> | undefined>(
    undefined,
  );

  const current = (((pos - 1) % N) + N) % N;

  // 複製の上にいたら、アニメーションなしで本物へ移る
  const posRef = useRef(pos);
  useEffect(() => {
    posRef.current = pos;
  }, [pos]);
  const settle = useCallback(() => {
    clearTimeout(settleTimer.current);
    moving.current = false;
    const p = posRef.current;
    if (p <= 0 || p >= N + 1) {
      setAnimate(false);
      setPos(p <= 0 ? N : 1);
    }
  }, []);

  const goToPos = useCallback(
    (next: number) => {
      if (moving.current) return;
      moving.current = true;
      setAnimate(true);
      setDragPx(0);
      setPos(Math.max(0, Math.min(N + 1, next)));
      // transitionend が来ない環境（アニメーション無効など）向けの保険
      clearTimeout(settleTimer.current);
      settleTimer.current = setTimeout(settle, DURATION_MS + 100);
    },
    [settle],
  );

  useEffect(() => () => clearTimeout(settleTimer.current), []);

  const onPointerDown = (e: React.PointerEvent) => {
    if (moving.current) return;
    drag.current = {
      x: e.clientX,
      y: e.clientY,
      id: e.pointerId,
      horizontal: null,
    };
  };
  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    const dx = e.clientX - d.x;
    const dy = e.clientY - d.y;
    // 最初の動きで横スワイプか縦スクロールかを決める
    if (d.horizontal === null) {
      if (Math.abs(dx) < 6 && Math.abs(dy) < 6) return;
      d.horizontal = Math.abs(dx) > Math.abs(dy);
      if (d.horizontal) e.currentTarget.setPointerCapture(e.pointerId);
    }
    if (!d.horizontal) return;
    setAnimate(false);
    setDragPx(dx);
  };
  const onPointerEnd = (e: React.PointerEvent) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    drag.current = null;
    if (!d.horizontal) return;
    const dx = e.clientX - d.x;
    if (dx <= -SWIPE_THRESHOLD_PX) goToPos(pos + 1);
    else if (dx >= SWIPE_THRESHOLD_PX) goToPos(pos - 1);
    else {
      // しきい値未満なら元の位置へ戻す
      setAnimate(true);
      setDragPx(0);
    }
  };

  return (
    <section className="mb-8">
      <div className="bg-white rounded-2xl shadow-card p-6 lg:p-10">
        <h3 className="text-center text-ink mb-4 lg:mb-6">
          <div className="text-[20px] lg:text-[32px] font-bold tracking-[0.12em]">
            活動風景
          </div>
          <div className="section-subtitle">Our Community</div>
        </h3>
        <p className="text-center text-[14px] lg:text-[18px] font-bold text-mauve-deep mb-6 lg:mb-10">
          音楽を通じて広がる、素敵な出会い。
        </p>

        <div
          className="relative mx-auto max-w-3xl"
          role="region"
          aria-roledescription="carousel"
          aria-label="活動風景の写真"
        >
          {/* 写真の縦中央に矢印を置くため、幅基準（cqw）で位置を決める */}
          <div className="@container relative">
            {/* touch-pan-y: 縦スクロールはブラウザに任せ、横の動きだけこちらで扱う */}
            <div
              className="overflow-hidden rounded-2xl touch-pan-y select-none"
              onPointerDown={onPointerDown}
              onPointerMove={onPointerMove}
              onPointerUp={onPointerEnd}
              onPointerCancel={onPointerEnd}
            >
              <ul
                className="flex"
                style={{
                  transform: `translateX(calc(${-pos * 100}% + ${dragPx}px))`,
                  transition: animate
                    ? `transform ${DURATION_MS}ms cubic-bezier(0.22, 1, 0.36, 1)`
                    : "none",
                }}
                onTransitionEnd={(e) => {
                  if (e.target === e.currentTarget) settle();
                }}
              >
                {SLIDES.map((photo, i) => {
                  const isClone = i === 0 || i === N + 1;
                  return (
                    <li
                      key={isClone ? `clone-${i}` : photo.src}
                      className="w-full shrink-0"
                      aria-roledescription={isClone ? undefined : "slide"}
                      aria-label={isClone ? undefined : `${i} / ${N}`}
                      aria-hidden={isClone || i !== pos || undefined}
                    >
                      <figure>
                        <div className="relative aspect-[3/2] overflow-hidden rounded-2xl bg-ivory">
                          <Image
                            src={photo.src}
                            alt={photo.alt}
                            fill
                            draggable={false}
                            sizes="(min-width: 1024px) 768px, 100vw"
                            className="object-cover"
                          />
                        </div>
                        <figcaption className="mt-3 lg:mt-4 text-center text-[13px] lg:text-[16px] text-ink [word-break:auto-phrase]">
                          {photo.caption}
                        </figcaption>
                      </figure>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* 前へ・次へ（写真の左右・縦中央。写真は 3:2 なので高さの半分 = 幅の 1/3） */}
            {[
              {
                label: "前の写真",
                dir: -1,
                side: "left-2 lg:-left-5",
                icon: "‹",
              },
              {
                label: "次の写真",
                dir: 1,
                side: "right-2 lg:-right-5",
                icon: "›",
              },
            ].map((btn) => (
              <button
                key={btn.label}
                type="button"
                aria-label={btn.label}
                onClick={() => goToPos(pos + btn.dir)}
                className={`absolute ${btn.side} top-[33.333cqw] -translate-y-1/2 flex size-10 lg:size-12 items-center justify-center rounded-full bg-white/90 text-mauve-deep text-[26px] lg:text-[30px] leading-none shadow-card transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mauve-deep`}
              >
                <span aria-hidden="true" className="-mt-1">
                  {btn.icon}
                </span>
              </button>
            ))}
          </div>

          {/* ページ送りの点 */}
          <div className="mt-4 flex justify-center gap-2">
            {PHOTOS.map((photo, i) => (
              <button
                key={photo.src}
                type="button"
                aria-label={`${i + 1}枚目の写真を表示`}
                aria-current={i === current}
                onClick={() => i !== current && goToPos(i + 1)}
                className={`h-2 rounded-full transition-all ${
                  i === current
                    ? "w-6 bg-mauve-deep"
                    : "w-2 bg-mauve-soft hover:bg-mauve"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
