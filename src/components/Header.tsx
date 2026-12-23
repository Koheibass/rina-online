import Link from "next/link";
import { NAV_ITEMS } from "@/lib/constants";
import { MobileMenu } from "./MobileMenu";

export function Header() {
  return (
    <nav className="sticky top-0 z-10 w-full bg-white/95 border-b border-line">
      <div className="flex items-center h-14 lg:h-16 px-4 lg:px-10">
        <div className="flex-1">
          <Link href="/" className="inline-flex flex-col leading-none no-underline">
            <span className="font-label italic text-[14px] text-mauve-deep tracking-[0.08em]">
              Oto Inochi Online
            </span>
            <span className="text-ink text-base lg:text-lg font-medium tracking-[0.18em] mt-1">
              おといのちオンライン
            </span>
          </Link>
        </div>
        <div className="flex items-center justify-end">
          {/* Desktop nav */}
          <div className="hidden lg:flex items-center gap-4 xl:gap-7">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="whitespace-nowrap text-ink text-[13px] xl:text-[14px] tracking-[0.06em] xl:tracking-[0.12em] no-underline hover:text-mauve-deep transition-colors"
              >
                {item.label}
              </a>
            ))}
          </div>
          {/* Mobile hamburger */}
          <MobileMenu />
        </div>
      </div>
    </nav>
  );
}
