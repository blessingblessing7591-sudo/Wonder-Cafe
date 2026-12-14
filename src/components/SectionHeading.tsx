interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  text?: string;
  light?: boolean;
}

export function SectionHeading({ eyebrow, title, text, light = false }: SectionHeadingProps) {
  return (
    <div className="mx-auto max-w-3xl text-center">
      {eyebrow ? (
        <p className={`font-logo text-[0.7rem] tracking-[0.28em] uppercase ${light ? "text-gold-soft" : "text-gold"}`}>
          {eyebrow}
        </p>
      ) : null}
      <h2 className={`mt-3 font-display text-4xl md:text-5xl ${light ? "text-cream" : "text-brown"}`}>{title}</h2>
      <div className="gold-rule mx-auto mt-4 w-40" />
      {text ? (
        <p className={`mt-4 text-base leading-7 ${light ? "text-cream/80" : "text-ink/80"}`}>{text}</p>
      ) : null}
    </div>
  );
}
