/**
 * AboutSection Component
 * Tells the story of Chill Out Arcade entertainment center
 * Features two-column layout with milestones styled as arcade achievements
 */

import { SectionTitle } from "./ui/SectionTitle";

export function AboutSection() {
  // Achievement milestones for the arcade
  const achievements = [
    { icon: "🎮", label: "EST. 2024", description: "Our doors opened" },
    { icon: "👨‍👩‍👧‍👦", label: "FAMILY OWNED", description: "Local business" },
    { icon: "🕹️", label: "50+ GAMES", description: "Classic & modern" },
    { icon: "🏆", label: "10K+ PLAYERS", description: "And counting" },
  ];

  return (
    <section
      id="about"
      className="
        py-20 md:py-28
        bg-[var(--dark-blue)]
        pixel-border-top
      "
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <SectionTitle
          title="PLAYER PROFILE"
          subtitle="Our Story"
          glowColor="orange"
        />

        {/* Two-column layout for content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          {/* Story text column */}
          <div>
            <p
              className="
                font-[family-name:var(--font-vt323)]
                text-xl md:text-2xl
                text-[var(--arcade-white)]
                leading-relaxed
                mb-6
              "
            >
              Welcome to CHILL OUT ARCADE, where nostalgia meets next-gen entertainment!
              We started with a simple dream: to create a place where families and
              friends can unplug from screens and reconnect through play.
            </p>
            <p
              className="
                font-[family-name:var(--font-vt323)]
                text-xl md:text-2xl
                text-[var(--arcade-white)]
                leading-relaxed
                mb-6
              "
            >
              From classic arcade cabinets that defined a generation to cutting-edge
              VR experiences, we&apos;ve curated the ultimate entertainment destination.
              Our laser tag arena brings competitive fun, while our outdoor mini
              golf course offers a relaxing challenge under the stars.
            </p>
            <p
              className="
                font-[family-name:var(--font-vt323)]
                text-xl md:text-2xl
                text-[var(--bright-orange)]
                leading-relaxed
              "
            >
              Ready to make memories? Insert coin and join the adventure!
            </p>
          </div>

          {/* Achievements/milestones column */}
          <div className="grid grid-cols-2 gap-4">
            {achievements.map((achievement, index) => (
              <div
                key={index}
                className="
                  retro-card
                  p-4 md:p-6
                  text-center
                "
              >
                {/* Achievement icon */}
                <span className="text-4xl mb-2 block">{achievement.icon}</span>

                {/* Achievement label */}
                <span
                  className="
                    font-[family-name:var(--font-press-start)]
                    text-[8px] md:text-[10px]
                    text-[var(--bright-orange)]
                    block mb-1
                  "
                >
                  {achievement.label}
                </span>

                {/* Achievement description */}
                <span
                  className="
                    font-[family-name:var(--font-vt323)]
                    text-lg
                    text-[var(--arcade-white)]
                    block
                  "
                >
                  {achievement.description}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
