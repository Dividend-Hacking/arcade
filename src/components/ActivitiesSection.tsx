/**
 * ActivitiesSection Component
 * Displays the four main entertainment offerings in a responsive grid
 * Each activity is presented as an arcade cabinet-styled card
 */

import { SectionTitle } from "./ui/SectionTitle";
import { ActivityCard } from "./ui/ActivityCard";

export function ActivitiesSection() {
  // Activity data for the entertainment center offerings
  const activities = [
    {
      icon: "🕹️",
      title: "ARCADE MACHINES",
      description:
        "Over 50 classic and modern arcade games. From Pac-Man to the latest racing simulators!",
    },
    {
      icon: "🔫",
      title: "LASER TAG",
      description:
        "Battle it out in our neon-lit arena! Multiple game modes for teams of all sizes.",
    },
    {
      icon: "🥽",
      title: "VR EXPERIENCES",
      description:
        "Step into another world with our cutting-edge VR stations. Adventure awaits!",
    },
    {
      icon: "⛳",
      title: "MINI GOLF",
      description:
        "18 holes of outdoor fun! Glow-in-the-dark night games available weekends.",
    },
  ];

  return (
    <section
      id="activities"
      className="
        py-20 md:py-28
        bg-[var(--steel-blue)]
        pixel-border-top
      "
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <SectionTitle
          title="SELECT YOUR GAME"
          subtitle="Choose Your Adventure"
          glowColor="orange"
        />

        {/* Activity cards grid - responsive 1/2/4 column layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {activities.map((activity, index) => (
            <ActivityCard
              key={index}
              icon={activity.icon}
              title={activity.title}
              description={activity.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
