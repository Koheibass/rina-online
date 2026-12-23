interface SectionTitleProps {
  title: string;
  subtitle: string;
  id?: string;
}

export function SectionTitle({ title, subtitle, id }: SectionTitleProps) {
  return (
    <h2
      id={id}
      className="text-xl lg:text-[26px] font-medium tracking-[0.15em] text-center text-ink mt-12 mb-6 lg:my-20 scroll-mt-20"
    >
      <div className="section-title-divider mb-3">{subtitle}</div>
      <div>{title}</div>
    </h2>
  );
}

export function SectionSubtitle({
  title,
  subtitle,
}: {
  title: string;
  subtitle: string;
}) {
  return (
    <h3 className="text-center text-ink my-4">
      <div className="text-lg lg:text-xl font-bold">{title}</div>
      <div className="section-subtitle">{subtitle}</div>
    </h3>
  );
}
