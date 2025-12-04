/**
 * ContactSection Component
 * Displays contact information, hours, and location
 * Styled with LED display aesthetic for operating hours
 */

import { SectionTitle } from "./ui/SectionTitle";
import { ArcadeButton } from "./ui/ArcadeButton";

export function ContactSection() {
  // Operating hours data
  const hours = [
    { day: "MON-THU", time: "2PM - 10PM" },
    { day: "FRIDAY", time: "2PM - 12AM" },
    { day: "SATURDAY", time: "10AM - 12AM" },
    { day: "SUNDAY", time: "10AM - 9PM" },
  ];

  return (
    <section
      id="contact"
      className="
        py-20 md:py-28
        bg-[var(--steel-blue)]
        pixel-border-top
      "
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <SectionTitle
          title="FIND US"
          subtitle="Insert Coin Here"
          glowColor="orange"
        />

        {/* Three-column layout for contact info */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Hours column */}
          <div className="retro-card p-6">
            <h3
              className="
                font-[family-name:var(--font-press-start)]
                text-xs
                text-[var(--bright-orange)]
                text-center mb-6
              "
            >
              HOURS
            </h3>

            {/* LED-style hours display */}
            <div className="space-y-3">
              {hours.map((schedule, index) => (
                <div
                  key={index}
                  className="flex justify-between items-center"
                >
                  <span
                    className="
                      font-[family-name:var(--font-vt323)]
                      text-lg
                      text-[var(--arcade-white)]
                    "
                  >
                    {schedule.day}
                  </span>
                  <span
                    className="
                      font-[family-name:var(--font-press-start)]
                      text-[8px]
                      text-[var(--bright-orange)]
                    "
                  >
                    {schedule.time}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Location column */}
          <div className="retro-card p-6">
            <h3
              className="
                font-[family-name:var(--font-press-start)]
                text-xs
                text-[var(--bright-orange)]
                text-center mb-6
              "
            >
              LOCATION
            </h3>

            {/* Address display */}
            <div className="text-center space-y-2">
              <p
                className="
                  font-[family-name:var(--font-vt323)]
                  text-xl
                  text-[var(--arcade-white)]
                "
              >
                123 Arcade Avenue
              </p>
              <p
                className="
                  font-[family-name:var(--font-vt323)]
                  text-xl
                  text-[var(--arcade-white)]
                "
              >
                Fun City, FC 12345
              </p>

              {/* Map placeholder */}
              <div
                className="
                  mt-4
                  h-24
                  bg-[var(--dark-blue)]
                  border-2 border-[var(--bright-orange)]
                  flex items-center justify-center
                "
              >
                <span
                  className="
                    font-[family-name:var(--font-vt323)]
                    text-lg
                    text-[var(--steel-blue)]
                  "
                >
                  [MAP PLACEHOLDER]
                </span>
              </div>

              <ArcadeButton variant="primary" size="sm" className="mt-4">
                GET DIRECTIONS
              </ArcadeButton>
            </div>
          </div>

          {/* Contact column */}
          <div className="retro-card p-6">
            <h3
              className="
                font-[family-name:var(--font-press-start)]
                text-xs
                text-[var(--bright-orange)]
                text-center mb-6
              "
            >
              CONTACT
            </h3>

            {/* Contact details */}
            <div className="space-y-4 text-center">
              {/* Phone */}
              <div>
                <span
                  className="
                    font-[family-name:var(--font-vt323)]
                    text-lg
                    text-[var(--steel-blue)]
                    block
                  "
                >
                  PHONE
                </span>
                <a
                  href="tel:+15551234567"
                  className="
                    font-[family-name:var(--font-press-start)]
                    text-[10px]
                    text-[var(--arcade-white)]
                    hover:text-[var(--bright-orange)]
                    transition-colors
                  "
                >
                  (555) 123-4567
                </a>
              </div>

              {/* Email */}
              <div>
                <span
                  className="
                    font-[family-name:var(--font-vt323)]
                    text-lg
                    text-[var(--steel-blue)]
                    block
                  "
                >
                  EMAIL
                </span>
                <a
                  href="mailto:play@retrozone.com"
                  className="
                    font-[family-name:var(--font-press-start)]
                    text-[8px]
                    text-[var(--arcade-white)]
                    hover:text-[var(--bright-orange)]
                    transition-colors
                  "
                >
                  PLAY@RETROZONE.COM
                </a>
              </div>

              {/* Social links */}
              <div className="pt-4">
                <span
                  className="
                    font-[family-name:var(--font-vt323)]
                    text-lg
                    text-[var(--steel-blue)]
                    block mb-2
                  "
                >
                  FOLLOW US
                </span>
                <div className="flex justify-center gap-4 text-2xl">
                  <a href="#" aria-label="Facebook" className="hover:scale-110 transition-transform">📘</a>
                  <a href="#" aria-label="Instagram" className="hover:scale-110 transition-transform">📸</a>
                  <a href="#" aria-label="Twitter" className="hover:scale-110 transition-transform">🐦</a>
                  <a href="#" aria-label="TikTok" className="hover:scale-110 transition-transform">🎵</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
