/**
 * SectionTitle Component
 * Consistent heading styling for page sections
 * Features arcade-style typography with optional neon glow effect
 *
 * @param title - Main heading text
 * @param subtitle - Optional descriptive text below the title
 * @param centered - Whether to center-align the text (default: true)
 * @param glowColor - Neon glow color: "orange" or "blue"
 */

interface SectionTitleProps {
  title: string;
  subtitle?: string;
  centered?: boolean;
  glowColor?: "orange" | "blue";
}

export function SectionTitle({
  title,
  subtitle,
  centered = true,
  glowColor = "orange",
}: SectionTitleProps) {
  // Determine text alignment based on centered prop
  const alignmentClasses = centered ? "text-center" : "text-left";

  // Apply neon glow effect based on color choice
  const glowClasses = glowColor === "orange" ? "neon-orange" : "neon-blue";

  return (
    <div className={`mb-12 ${alignmentClasses}`}>
      {/* Main title with pixel font and neon glow */}
      <h2
        className={`
          font-[family-name:var(--font-press-start)]
          text-xl md:text-2xl lg:text-3xl
          text-[var(--arcade-white)]
          ${glowClasses}
          mb-4
        `}
      >
        {title}
      </h2>

      {/* Optional subtitle with display font */}
      {subtitle && (
        <p
          className="
            font-[family-name:var(--font-bangers)]
            text-2xl md:text-3xl
            text-[var(--bright-orange)]
            tracking-wide
          "
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
