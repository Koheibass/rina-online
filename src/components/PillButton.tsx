import Link from "next/link";

interface PillButtonProps {
  href: string;
  children: React.ReactNode;
  external?: boolean;
}

export function PillButton({
  href,
  children,
  external = false,
}: PillButtonProps) {
  const classes =
    "inline-block whitespace-nowrap text-white bg-mauve-deep px-6 sm:px-8 lg:px-16 py-2.5 lg:py-3 rounded-full shadow-button font-medium tracking-[0.08em] sm:tracking-[0.15em] text-center no-underline transition-all duration-300 hover:bg-mauve hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mauve-deep";

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}
