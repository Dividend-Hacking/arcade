/**
 * PricingCard Component
 * Displays pricing tier information styled like arcade high-score tables
 * Features highlighted "best value" option and arcade-themed presentation
 *
 * @param title - Tier name (e.g., "PLAYER 1", "PLAYER 2")
 * @param price - Price amount (e.g., "$15")
 * @param features - Array of included features
 * @param highlighted - Whether this is the recommended/best value tier
 * @param priceNote - Optional note under price (e.g., "per person")
 */

import { ArcadeButton } from "./ArcadeButton";

interface PricingCardProps {
  title: string;
  price: string;
  features: string[];
  highlighted?: boolean;
  priceNote?: string;
}

export function PricingCard({
  title,
  price,
  features,
  highlighted = false,
  priceNote = "per person",
}: PricingCardProps) {
  return (
    <div
      className={`
        retro-card p-6 flex flex-col h-full relative
        ${highlighted ? "animate-glow-pulse scale-105 z-10" : ""}
      `}
    >
      {/* Best value badge for highlighted tier */}
      {highlighted && (
        <div
          className="
            absolute -top-4 left-1/2 -translate-x-1/2
            bg-[var(--bright-orange)]
            text-[var(--arcade-black)]
            font-[family-name:var(--font-press-start)]
            text-[8px]
            px-3 py-1
            border-2 border-[var(--arcade-black)]
          "
        >
          BEST VALUE
        </div>
      )}

      {/* Tier title styled like player select screen */}
      <h3
        className="
          font-[family-name:var(--font-press-start)]
          text-xs md:text-sm
          text-[var(--bright-orange)]
          text-center
          mb-4
        "
      >
        {title}
      </h3>

      {/* Price display styled like arcade score */}
      <div className="text-center mb-6">
        <span
          className="
            font-[family-name:var(--font-press-start)]
            text-2xl md:text-3xl
            text-[var(--arcade-white)]
            neon-orange
          "
        >
          {price}
        </span>
        <p
          className="
            font-[family-name:var(--font-vt323)]
            text-lg
            text-[var(--steel-blue)]
            mt-1
          "
        >
          {priceNote}
        </p>
      </div>

      {/* Feature list with arcade bullet points */}
      <ul className="flex-grow mb-6 space-y-3">
        {features.map((feature, index) => (
          <li
            key={index}
            className="
              font-[family-name:var(--font-vt323)]
              text-lg md:text-xl
              text-[var(--arcade-white)]
              flex items-start gap-2
            "
          >
            {/* Pixel-style bullet point */}
            <span className="text-[var(--bright-orange)]">►</span>
            {feature}
          </li>
        ))}
      </ul>

      {/* Select tier button */}
      <ArcadeButton
        variant={highlighted ? "primary" : "secondary"}
        size="md"
        className="w-full"
      >
        SELECT
      </ArcadeButton>
    </div>
  );
}
