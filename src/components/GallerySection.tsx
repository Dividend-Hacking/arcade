/**
 * GallerySection Component
 * Displays image placeholders styled as CRT monitors/arcade screens
 * Creates visual atmosphere showcasing the entertainment center
 */

import { SectionTitle } from "./ui/SectionTitle";

export function GallerySection() {
  // Gallery items with placeholder descriptions
  // These would be replaced with actual images in production
  const galleryItems = [
    { id: 1, label: "ARCADE FLOOR", color: "var(--burnt-orange)" },
    { id: 2, label: "LASER TAG ARENA", color: "var(--bright-orange)" },
    { id: 3, label: "VR ZONE", color: "var(--steel-blue)" },
    { id: 4, label: "MINI GOLF", color: "var(--dark-blue)" },
    { id: 5, label: "PARTY ROOM", color: "var(--burnt-orange)" },
    { id: 6, label: "SNACK BAR", color: "var(--bright-orange)" },
  ];

  return (
    <section
      id="gallery"
      className="
        py-20 md:py-28
        bg-[var(--steel-blue)]
        pixel-border-top
      "
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <SectionTitle
          title="SCREENSHOTS"
          subtitle="Peek Inside The Action"
          glowColor="orange"
        />

        {/* Gallery grid - masonry-like layout with varied sizes */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
          {galleryItems.map((item, index) => (
            <div
              key={item.id}
              className={`
                retro-card
                aspect-video
                flex items-center justify-center
                overflow-hidden
                relative
                crt-effect
                ${index === 0 || index === 5 ? "md:col-span-2" : ""}
              `}
              style={{ backgroundColor: item.color }}
            >
              {/* Placeholder content - replace with actual images */}
              <div className="relative z-20 text-center p-4">
                <span
                  className="
                    font-[family-name:var(--font-press-start)]
                    text-[10px] md:text-xs
                    text-[var(--arcade-white)]
                    block
                  "
                >
                  {item.label}
                </span>
                <span
                  className="
                    font-[family-name:var(--font-vt323)]
                    text-lg
                    text-[var(--arcade-white)]
                    opacity-60
                    block mt-2
                  "
                >
                  [IMAGE PLACEHOLDER]
                </span>
              </div>

              {/* Decorative corner brackets like arcade screens */}
              <div className="absolute top-2 left-2 w-4 h-4 border-t-2 border-l-2 border-[var(--arcade-white)] opacity-50" />
              <div className="absolute top-2 right-2 w-4 h-4 border-t-2 border-r-2 border-[var(--arcade-white)] opacity-50" />
              <div className="absolute bottom-2 left-2 w-4 h-4 border-b-2 border-l-2 border-[var(--arcade-white)] opacity-50" />
              <div className="absolute bottom-2 right-2 w-4 h-4 border-b-2 border-r-2 border-[var(--arcade-white)] opacity-50" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
