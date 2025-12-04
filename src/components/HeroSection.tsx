/**
 * HeroSection Component
 * Full-viewport hero with neon text effects and CRT overlay
 * Features main headline, tagline, and call-to-action buttons
 * Creates the initial visual impact for the arcade experience
 */

import { ArcadeButton } from "./ui/ArcadeButton";
import { SnowflakeLogo } from "./ui/SnowflakeLogo";

export function HeroSection() {
  return (
    <section
      id="hero"
      className="
        relative
        min-h-screen
        flex items-center justify-center
        bg-gradient-to-b from-[var(--dark-blue)] via-[var(--dark-blue)] to-[var(--steel-blue)]
        crt-effect
        overflow-hidden
        pt-16 md:pt-20
      "
    >
      {/* Decorative floating pixel elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Floating joystick icon */}
        <span className="absolute top-1/4 left-1/6 text-4xl animate-float opacity-30">
          🕹️
        </span>
        {/* Floating star */}
        <span
          className="absolute top-1/3 right-1/4 text-3xl animate-float opacity-40"
          style={{ animationDelay: "1s" }}
        >
          ⭐
        </span>
        {/* Floating coin */}
        <span
          className="absolute bottom-1/3 left-1/4 text-3xl animate-float opacity-30"
          style={{ animationDelay: "0.5s" }}
        >
          🪙
        </span>
        {/* Floating controller */}
        <span
          className="absolute bottom-1/4 right-1/6 text-4xl animate-float opacity-40"
          style={{ animationDelay: "1.5s" }}
        >
          🎮
        </span>
      </div>

      {/* Main hero content */}
      <div className="relative z-20 text-center px-4 max-w-4xl mx-auto">
        {/* Snowflake logo above headline */}
        <div className="mb-6 flex justify-center">
          <SnowflakeLogo size="xl" />
        </div>

        {/* Main headline with flickering neon effect */}
        <h1
          className="
            font-[family-name:var(--font-press-start)]
            text-2xl sm:text-3xl md:text-4xl lg:text-5xl
            text-[var(--arcade-white)]
            animate-flicker
            mb-6
            leading-tight
          "
        >
          CHILL OUT ARCADE
        </h1>

        {/* Tagline with bold display font */}
        <p
          className="
            font-[family-name:var(--font-bangers)]
            text-3xl sm:text-4xl md:text-5xl
            text-[var(--bright-orange)]
            tracking-wider
            mb-8
          "
        >
          LEVEL UP YOUR FUN!
        </p>

        {/* Descriptive text */}
        <p
          className="
            font-[family-name:var(--font-vt323)]
            text-xl md:text-2xl
            text-[var(--arcade-white)]
            mb-10
            max-w-2xl mx-auto
          "
        >
          Classic arcade games • Laser tag battles • Immersive VR • Mini golf adventures
        </p>

        {/* Call-to-action buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <ArcadeButton variant="primary" size="lg" href="#pricing">
            BOOK NOW
          </ArcadeButton>
          <ArcadeButton variant="secondary" size="lg" href="#activities">
            VIEW ACTIVITIES
          </ArcadeButton>
        </div>

        {/* Scroll indicator */}
        <div className="mt-16 animate-bounce">
          <span
            className="
              font-[family-name:var(--font-vt323)]
              text-lg
              text-[var(--steel-blue)]
            "
          >
            ▼ SCROLL DOWN ▼
          </span>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div
        className="
          absolute bottom-0 left-0 right-0 h-32
          bg-gradient-to-t from-[var(--steel-blue)] to-transparent
          pointer-events-none
        "
      />
    </section>
  );
}
