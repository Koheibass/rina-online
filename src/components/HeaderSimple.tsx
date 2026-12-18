import Link from "next/link";

export function HeaderSimple() {
  return (
    <nav className="sticky top-0 z-10 w-full bg-white/95 border-b border-line">
      <div className="flex items-center h-14 lg:h-16 px-4 lg:px-10">
        <Link href="/" className="inline-flex flex-col leading-none no-underline">
          <span className="font-label italic text-[13px] lg:text-[14px] text-mauve-deep tracking-[0.08em]">
            Oto Inochi Online
          </span>
          <span className="text-ink text-base lg:text-lg font-medium tracking-[0.18em] mt-1">
            おといのちオンライン
          </span>
        </Link>
      </div>
    </nav>
  );
}
