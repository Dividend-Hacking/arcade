/**
 * GallerySection Component
 * Displays image placeholders styled as CRT monitors/arcade screens
 * Creates visual atmosphere showcasing the entertainment center
 */

import { SectionTitle } from "./ui/SectionTitle";
import {
  ArcadeFloorArt,
  LaserTagArt,
  VRZoneArt,
  MiniGolfArt,
  PartyRoomArt,
  SnackBarArt,
} from "./ui/PixelArt";

export function GallerySection() {
  // Gallery items with pixel art components for each section
  // Each item displays an 8-bit style SVG representing the activity
  const galleryItems = [
    { id: 1, label: "ARCADE FLOOR", color: "var(--burnt-orange)", Art: ArcadeFloorArt },
    { id: 2, label: "LASER TAG ARENA", color: "var(--bright-orange)", Art: LaserTagArt },
    { id: 3, label: "VR ZONE", color: "var(--steel-blue)", Art: VRZoneArt },
    { id: 4, label: "MINI GOLF", color: "var(--dark-blue)", Art: MiniGolfArt },
    { id: 5, label: "PARTY ROOM", color: "var(--burnt-orange)", Art: PartyRoomArt },
    { id: 6, label: "SNACK BAR", color: "var(--bright-orange)", Art: SnackBarArt },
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
              {/* Pixel art content with label */}
              <div className="relative z-20 text-center p-4 flex flex-col items-center justify-center h-full">
                <span
                  className="
                    font-[family-name:var(--font-press-start)]
                    text-[10px] md:text-xs
                    text-[var(--arcade-white)]
                    block mb-2
                    drop-shadow-[0_2px_2px_rgba(0,0,0,0.8)]
                  "
                >
                  {item.label}
                </span>
                {/* Render the pixel art SVG component for this gallery item */}
                <div className="flex-1 flex items-center justify-center w-full">
                  <item.Art />
                </div>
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
