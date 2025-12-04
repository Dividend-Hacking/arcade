/**
 * ActivityCard Component
 * Displays individual activity offerings styled like arcade cabinet screens
 * Used in the Activities section to showcase arcade, laser tag, VR, and mini golf
 *
 * @param title - Activity name (e.g., "ARCADE MACHINES")
 * @param description - Brief description of the activity
 * @param icon - Emoji or text icon representing the activity
 */

import { ArcadeButton } from "./ArcadeButton";

interface ActivityCardProps {
  title: string;
  description: string;
  icon: string;
}

export function ActivityCard({ title, description, icon }: ActivityCardProps) {
  return (
    <div className="retro-card p-6 flex flex-col items-center text-center h-full">
      {/* Icon display area - styled like an arcade screen */}
      <div
        className="
          w-24 h-24
          flex items-center justify-center
          text-5xl
          mb-4
          bg-[var(--dark-blue)]
          border-2 border-[var(--bright-orange)]
          rounded
        "
      >
        {icon}
      </div>

      {/* Activity title with pixel font */}
      <h3
        className="
          font-[family-name:var(--font-press-start)]
          text-[10px] md:text-xs
          text-[var(--arcade-white)]
          mb-3
          leading-relaxed
        "
      >
        {title}
      </h3>

      {/* Activity description with body font */}
      <p
        className="
          font-[family-name:var(--font-vt323)]
          text-lg md:text-xl
          text-[var(--arcade-white)]
          mb-4
          flex-grow
        "
      >
        {description}
      </p>

      {/* Call-to-action button */}
      <ArcadeButton variant="primary" size="sm">
        PLAY NOW
      </ArcadeButton>
    </div>
  );
}
