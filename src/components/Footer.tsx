/**
 * Footer Component
 * Credits-style footer with "GAME OVER" theming
 * Includes newsletter signup and social links
 */

export function Footer() {
  return (
    <footer
      className="
        py-12
        bg-[var(--arcade-black)]
        border-t-4 border-[var(--bright-orange)]
      "
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Game Over Title */}
        <div className="text-center mb-8">
          <h2
            className="
              font-[family-name:var(--font-press-start)]
              text-2xl md:text-3xl
              text-[var(--bright-orange)]
              animate-flicker
              mb-2
            "
          >
            GAME OVER
          </h2>
          <p
            className="
              font-[family-name:var(--font-vt323)]
              text-xl
              text-[var(--arcade-white)]
            "
          >
            Thanks for playing! See you soon.
          </p>
        </div>

        {/* Newsletter Signup - styled like high score name entry */}
        <div className="max-w-md mx-auto mb-10">
          <p
            className="
              font-[family-name:var(--font-press-start)]
              text-[10px]
              text-[var(--steel-blue)]
              text-center mb-4
            "
          >
            ENTER YOUR EMAIL FOR HIGH SCORES & DEALS
          </p>
          <form className="flex gap-2">
            <input
              type="email"
              placeholder="YOUR@EMAIL.COM"
              className="
                flex-grow
                bg-[var(--dark-blue)]
                border-2 border-[var(--bright-orange)]
                text-[var(--arcade-white)]
                font-[family-name:var(--font-vt323)]
                text-lg
                px-4 py-2
                placeholder:text-[var(--steel-blue)]
                focus:outline-none
                focus:border-[var(--arcade-yellow)]
              "
            />
            <button
              type="submit"
              className="
                arcade-btn
                bg-[var(--bright-orange)]
                text-[var(--arcade-black)]
                font-[family-name:var(--font-press-start)]
                text-[8px]
                px-4 py-2
              "
            >
              JOIN
            </button>
          </form>
        </div>

        {/* Bottom credits section */}
        <div className="border-t border-[var(--dark-blue)] pt-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            {/* Logo */}
            <span
              className="
                font-[family-name:var(--font-press-start)]
                text-[10px]
                text-[var(--arcade-white)]
              "
            >
              CHILL OUT ARCADE
            </span>

            {/* Credits text */}
            <p
              className="
                font-[family-name:var(--font-vt323)]
                text-lg
                text-[var(--steel-blue)]
                text-center
              "
            >
              © 2024 CHILL OUT ARCADE. ALL RIGHTS RESERVED.
            </p>

            {/* Coin counter decoration */}
            <span
              className="
                font-[family-name:var(--font-press-start)]
                text-[10px]
                text-[var(--bright-orange)]
              "
            >
              CREDITS: ∞
            </span>
          </div>

          {/* Additional links */}
          <div className="flex justify-center gap-6 mt-6">
            <a
              href="#"
              className="
                font-[family-name:var(--font-vt323)]
                text-lg
                text-[var(--arcade-white)]
                hover:text-[var(--bright-orange)]
                transition-colors
              "
            >
              Privacy Policy
            </a>
            <a
              href="#"
              className="
                font-[family-name:var(--font-vt323)]
                text-lg
                text-[var(--arcade-white)]
                hover:text-[var(--bright-orange)]
                transition-colors
              "
            >
              Terms of Service
            </a>
            <a
              href="#"
              className="
                font-[family-name:var(--font-vt323)]
                text-lg
                text-[var(--arcade-white)]
                hover:text-[var(--bright-orange)]
                transition-colors
              "
            >
              Careers
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
