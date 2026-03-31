interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  highlight?: string;
  description?: string;
  centered?: boolean;
  light?: boolean;
}

export default function SectionHeading({
  eyebrow,
  title,
  highlight,
  description,
  centered = false,
  light = false,
}: SectionHeadingProps) {
  const titleParts = highlight ? title.split(highlight) : [title];

  return (
    <div className={centered ? "text-center" : ""}>
      {eyebrow && (
        <p
          className={`text-xs font-semibold uppercase tracking-[0.2em] mb-3 ${light ? "text-[#D6EAF8]" : "text-[#1C3A5F]"}`}
        >
          {eyebrow}
        </p>
      )}
      <h2
        className={`text-3xl sm:text-4xl font-bold leading-tight font-serif ${light ? "text-white" : "text-[#1A1A1A]"}`}
      >
        {highlight ? (
          <>
            {titleParts[0]}
            <span className={light ? "text-[#D6EAF8]" : "text-[#1C3A5F]"}>
              {highlight}
            </span>
            {titleParts[1]}
          </>
        ) : (
          title
        )}
      </h2>
      {description && (
        <p
          className={`mt-4 text-base leading-relaxed max-w-2xl ${light ? "text-[#D6EAF8]/80" : "text-[#6B6B6B]"}`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
