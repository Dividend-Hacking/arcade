/**
 * PricingSection Component
 * Displays pricing tiers in arcade high-score table style
 * Features three tiers with the middle tier highlighted as best value
 */

import { SectionTitle } from "./ui/SectionTitle";
import { PricingCard } from "./ui/PricingCard";

export function PricingSection() {
  // Pricing tier data - structured for easy updates
  const pricingTiers = [
    {
      title: "PLAYER 1",
      price: "$15",
      features: [
        "2 Hours Arcade Access",
        "1 Laser Tag Game",
        "Free Drink",
      ],
      highlighted: false,
    },
    {
      title: "PLAYER 2",
      price: "$29",
      features: [
        "Unlimited Day Arcade",
        "2 Laser Tag Games",
        "1 VR Session (30 min)",
        "Free Snack + Drink",
      ],
      highlighted: true,
    },
    {
      title: "PARTY MODE",
      price: "$49",
      features: [
        "Full Day All Access",
        "Unlimited Laser Tag",
        "2 VR Sessions",
        "Mini Golf Round",
        "Party Room (1 hour)",
      ],
      highlighted: false,
    },
  ];

  return (
    <section
      id="pricing"
      className="
        py-20 md:py-28
        bg-[var(--dark-blue)]
        pixel-border-top
      "
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <SectionTitle
          title="INSERT COIN"
          subtitle="Choose Your Pass"
          glowColor="orange"
        />

        {/* Pricing cards grid - stacked on mobile, side-by-side on larger screens */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-6 items-stretch">
          {pricingTiers.map((tier, index) => (
            <PricingCard
              key={index}
              title={tier.title}
              price={tier.price}
              features={tier.features}
              highlighted={tier.highlighted}
            />
          ))}
        </div>

        {/* Additional info note */}
        <p
          className="
            font-[family-name:var(--font-vt323)]
            text-lg
            text-[var(--steel-blue)]
            text-center
            mt-10
          "
        >
          * Group discounts available for parties of 10+ | Private events available
        </p>
      </div>
    </section>
  );
}
