/**
 * SnowflakeLogo Component
 * Custom SVG snowflake with glow effect for Chill Out Arcade branding
 * Available in multiple sizes for header, hero, and footer use
 *
 * @param size - Size variant: "sm" (24px), "md" (32px), "lg" (48px), "xl" (64px)
 * @param className - Additional CSS classes for positioning
 */

interface SnowflakeLogoProps {
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
}

export function SnowflakeLogo({ size = "md", className = "" }: SnowflakeLogoProps) {
  // Size mapping for different use cases
  const sizeMap = {
    sm: 24,
    md: 32,
    lg: 48,
    xl: 64,
  };

  const pixelSize = sizeMap[size];

  return (
    <svg
      width={pixelSize}
      height={pixelSize}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Chill Out Arcade snowflake logo"
      style={{
        filter: "drop-shadow(0 0 8px var(--bright-orange)) drop-shadow(0 0 16px var(--burnt-orange))",
      }}
    >
      {/* Main vertical line */}
      <line
        x1="32"
        y1="4"
        x2="32"
        y2="60"
        stroke="var(--bright-orange)"
        strokeWidth="4"
        strokeLinecap="round"
      />

      {/* Main horizontal line */}
      <line
        x1="4"
        y1="32"
        x2="60"
        y2="32"
        stroke="var(--bright-orange)"
        strokeWidth="4"
        strokeLinecap="round"
      />

      {/* Diagonal line (top-left to bottom-right) */}
      <line
        x1="12"
        y1="12"
        x2="52"
        y2="52"
        stroke="var(--bright-orange)"
        strokeWidth="4"
        strokeLinecap="round"
      />

      {/* Diagonal line (top-right to bottom-left) */}
      <line
        x1="52"
        y1="12"
        x2="12"
        y2="52"
        stroke="var(--bright-orange)"
        strokeWidth="4"
        strokeLinecap="round"
      />

      {/* Top branch decorations */}
      <line x1="32" y1="12" x2="24" y2="4" stroke="var(--bright-orange)" strokeWidth="3" strokeLinecap="round" />
      <line x1="32" y1="12" x2="40" y2="4" stroke="var(--bright-orange)" strokeWidth="3" strokeLinecap="round" />

      {/* Bottom branch decorations */}
      <line x1="32" y1="52" x2="24" y2="60" stroke="var(--bright-orange)" strokeWidth="3" strokeLinecap="round" />
      <line x1="32" y1="52" x2="40" y2="60" stroke="var(--bright-orange)" strokeWidth="3" strokeLinecap="round" />

      {/* Left branch decorations */}
      <line x1="12" y1="32" x2="4" y2="24" stroke="var(--bright-orange)" strokeWidth="3" strokeLinecap="round" />
      <line x1="12" y1="32" x2="4" y2="40" stroke="var(--bright-orange)" strokeWidth="3" strokeLinecap="round" />

      {/* Right branch decorations */}
      <line x1="52" y1="32" x2="60" y2="24" stroke="var(--bright-orange)" strokeWidth="3" strokeLinecap="round" />
      <line x1="52" y1="32" x2="60" y2="40" stroke="var(--bright-orange)" strokeWidth="3" strokeLinecap="round" />

      {/* Center circle */}
      <circle
        cx="32"
        cy="32"
        r="6"
        fill="var(--arcade-white)"
        stroke="var(--bright-orange)"
        strokeWidth="2"
      />

      {/* Small decorative circles on each arm */}
      <circle cx="32" cy="16" r="3" fill="var(--arcade-white)" />
      <circle cx="32" cy="48" r="3" fill="var(--arcade-white)" />
      <circle cx="16" cy="32" r="3" fill="var(--arcade-white)" />
      <circle cx="48" cy="32" r="3" fill="var(--arcade-white)" />
    </svg>
  );
}
