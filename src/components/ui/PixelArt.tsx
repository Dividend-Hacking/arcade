/**
 * PixelArt Component Library
 * Collection of 8-bit style pixel art SVGs for the retro arcade theme
 * Each component renders an inline SVG with blocky pixel aesthetics
 */

// Color constants matching the site's CSS variables
const COLORS = {
  white: "#f0f0f0",
  orange: "#FF8000",
  burntOrange: "#C83200",
  darkBlue: "#000080",
  steelBlue: "#4682B4",
  black: "#0a0a0a",
};

/**
 * ArcadeFloorArt - Pixel art arcade cabinet silhouettes
 * Displays classic arcade machine shapes
 */
export function ArcadeFloorArt() {
  return (
    <svg
      viewBox="0 0 64 48"
      className="w-full h-full max-w-[200px]"
      style={{ imageRendering: "pixelated" }}
    >
      {/* Left arcade cabinet */}
      <rect x="8" y="8" width="16" height="36" fill={COLORS.darkBlue} />
      <rect x="10" y="10" width="12" height="10" fill={COLORS.orange} />
      <rect x="12" y="22" width="8" height="4" fill={COLORS.steelBlue} />
      <rect x="10" y="28" width="4" height="4" fill={COLORS.burntOrange} />
      <rect x="16" y="28" width="4" height="4" fill={COLORS.orange} />
      <rect x="8" y="40" width="6" height="4" fill={COLORS.black} />
      <rect x="18" y="40" width="6" height="4" fill={COLORS.black} />

      {/* Right arcade cabinet */}
      <rect x="40" y="8" width="16" height="36" fill={COLORS.darkBlue} />
      <rect x="42" y="10" width="12" height="10" fill={COLORS.burntOrange} />
      <rect x="44" y="22" width="8" height="4" fill={COLORS.steelBlue} />
      <rect x="42" y="28" width="4" height="4" fill={COLORS.orange} />
      <rect x="48" y="28" width="4" height="4" fill={COLORS.burntOrange} />
      <rect x="40" y="40" width="6" height="4" fill={COLORS.black} />
      <rect x="50" y="40" width="6" height="4" fill={COLORS.black} />

      {/* Floor line */}
      <rect x="0" y="44" width="64" height="4" fill={COLORS.steelBlue} />
    </svg>
  );
}

/**
 * LaserTagArt - Pixel art laser gun with beams
 * Represents the laser tag arena experience
 */
export function LaserTagArt() {
  return (
    <svg
      viewBox="0 0 64 48"
      className="w-full h-full max-w-[200px]"
      style={{ imageRendering: "pixelated" }}
    >
      {/* Laser gun body */}
      <rect x="8" y="20" width="32" height="12" fill={COLORS.darkBlue} />
      <rect x="12" y="16" width="8" height="4" fill={COLORS.darkBlue} />
      <rect x="36" y="22" width="8" height="8" fill={COLORS.steelBlue} />
      <rect x="20" y="32" width="8" height="8" fill={COLORS.darkBlue} />

      {/* Gun details */}
      <rect x="14" y="22" width="4" height="4" fill={COLORS.orange} />
      <rect x="38" y="24" width="4" height="4" fill={COLORS.burntOrange} />

      {/* Laser beams shooting from gun */}
      <rect x="44" y="24" width="4" height="4" fill={COLORS.orange} />
      <rect x="50" y="24" width="4" height="4" fill={COLORS.orange} />
      <rect x="56" y="24" width="4" height="4" fill={COLORS.orange} />
      <rect x="48" y="20" width="4" height="4" fill={COLORS.burntOrange} />
      <rect x="54" y="16" width="4" height="4" fill={COLORS.burntOrange} />
      <rect x="48" y="28" width="4" height="4" fill={COLORS.burntOrange} />
      <rect x="54" y="32" width="4" height="4" fill={COLORS.burntOrange} />
    </svg>
  );
}

/**
 * VRZoneArt - Pixel art VR headset
 * Represents the virtual reality gaming area
 */
export function VRZoneArt() {
  return (
    <svg
      viewBox="0 0 64 48"
      className="w-full h-full max-w-[200px]"
      style={{ imageRendering: "pixelated" }}
    >
      {/* VR headset main body */}
      <rect x="12" y="16" width="40" height="20" fill={COLORS.darkBlue} />
      <rect x="8" y="20" width="4" height="12" fill={COLORS.darkBlue} />
      <rect x="52" y="20" width="4" height="12" fill={COLORS.darkBlue} />

      {/* Lens areas */}
      <rect x="16" y="20" width="12" height="12" fill={COLORS.steelBlue} />
      <rect x="36" y="20" width="12" height="12" fill={COLORS.steelBlue} />

      {/* Lens glow effect */}
      <rect x="18" y="22" width="8" height="8" fill={COLORS.orange} />
      <rect x="38" y="22" width="8" height="8" fill={COLORS.orange} />

      {/* Inner lens detail */}
      <rect x="20" y="24" width="4" height="4" fill={COLORS.burntOrange} />
      <rect x="40" y="24" width="4" height="4" fill={COLORS.burntOrange} />

      {/* Head strap */}
      <rect x="4" y="22" width="4" height="8" fill={COLORS.steelBlue} />
      <rect x="56" y="22" width="4" height="8" fill={COLORS.steelBlue} />
    </svg>
  );
}

/**
 * MiniGolfArt - Pixel art golf flag and ball
 * Represents the mini golf course
 */
export function MiniGolfArt() {
  return (
    <svg
      viewBox="0 0 64 48"
      className="w-full h-full max-w-[200px]"
      style={{ imageRendering: "pixelated" }}
    >
      {/* Flag pole */}
      <rect x="40" y="8" width="4" height="32" fill={COLORS.white} />

      {/* Flag */}
      <rect x="20" y="8" width="20" height="12" fill={COLORS.burntOrange} />
      <rect x="24" y="12" width="4" height="4" fill={COLORS.orange} />
      <rect x="32" y="12" width="4" height="4" fill={COLORS.orange} />

      {/* Hole */}
      <rect x="36" y="40" width="12" height="4" fill={COLORS.black} />

      {/* Golf ball */}
      <rect x="12" y="36" width="8" height="8" fill={COLORS.white} />
      <rect x="14" y="38" width="4" height="4" fill={COLORS.steelBlue} />

      {/* Ground/green */}
      <rect x="0" y="44" width="64" height="4" fill={COLORS.steelBlue} />

      {/* Ball trail (motion effect) */}
      <rect x="4" y="38" width="4" height="4" fill={COLORS.orange} opacity="0.6" />
      <rect x="0" y="38" width="2" height="4" fill={COLORS.orange} opacity="0.3" />
    </svg>
  );
}

/**
 * PartyRoomArt - Pixel art balloons and confetti
 * Represents the party/event space
 */
export function PartyRoomArt() {
  return (
    <svg
      viewBox="0 0 64 48"
      className="w-full h-full max-w-[200px]"
      style={{ imageRendering: "pixelated" }}
    >
      {/* Left balloon */}
      <rect x="8" y="8" width="12" height="16" fill={COLORS.orange} />
      <rect x="10" y="6" width="8" height="4" fill={COLORS.orange} />
      <rect x="10" y="22" width="8" height="4" fill={COLORS.orange} />
      <rect x="12" y="10" width="4" height="4" fill={COLORS.white} opacity="0.5" />
      <rect x="12" y="26" width="2" height="10" fill={COLORS.white} />

      {/* Middle balloon */}
      <rect x="26" y="4" width="12" height="16" fill={COLORS.burntOrange} />
      <rect x="28" y="2" width="8" height="4" fill={COLORS.burntOrange} />
      <rect x="28" y="18" width="8" height="4" fill={COLORS.burntOrange} />
      <rect x="30" y="6" width="4" height="4" fill={COLORS.white} opacity="0.5" />
      <rect x="30" y="22" width="2" height="14" fill={COLORS.white} />

      {/* Right balloon */}
      <rect x="44" y="10" width="12" height="16" fill={COLORS.steelBlue} />
      <rect x="46" y="8" width="8" height="4" fill={COLORS.steelBlue} />
      <rect x="46" y="24" width="8" height="4" fill={COLORS.steelBlue} />
      <rect x="48" y="12" width="4" height="4" fill={COLORS.white} opacity="0.5" />
      <rect x="48" y="28" width="2" height="8" fill={COLORS.white} />

      {/* Confetti pieces */}
      <rect x="4" y="28" width="4" height="4" fill={COLORS.orange} />
      <rect x="20" y="38" width="4" height="4" fill={COLORS.burntOrange} />
      <rect x="38" y="32" width="4" height="4" fill={COLORS.orange} />
      <rect x="56" y="36" width="4" height="4" fill={COLORS.steelBlue} />
      <rect x="16" y="44" width="4" height="4" fill={COLORS.darkBlue} />
      <rect x="48" y="42" width="4" height="4" fill={COLORS.burntOrange} />
    </svg>
  );
}

/**
 * SnackBarArt - Pixel art popcorn and soda
 * Represents the food and beverage area
 */
export function SnackBarArt() {
  return (
    <svg
      viewBox="0 0 64 48"
      className="w-full h-full max-w-[200px]"
      style={{ imageRendering: "pixelated" }}
    >
      {/* Popcorn bucket */}
      <rect x="6" y="16" width="20" height="24" fill={COLORS.burntOrange} />
      <rect x="4" y="16" width="2" height="24" fill={COLORS.darkBlue} />
      <rect x="26" y="16" width="2" height="24" fill={COLORS.darkBlue} />
      <rect x="8" y="20" width="4" height="4" fill={COLORS.orange} />
      <rect x="14" y="18" width="4" height="4" fill={COLORS.orange} />
      <rect x="20" y="22" width="4" height="4" fill={COLORS.orange} />

      {/* Popcorn pieces */}
      <rect x="8" y="8" width="6" height="8" fill={COLORS.white} />
      <rect x="14" y="6" width="6" height="10" fill={COLORS.white} />
      <rect x="20" y="10" width="6" height="6" fill={COLORS.white} />
      <rect x="10" y="4" width="4" height="4" fill={COLORS.white} />
      <rect x="18" y="2" width="4" height="4" fill={COLORS.white} />

      {/* Soda cup */}
      <rect x="38" y="14" width="18" height="26" fill={COLORS.darkBlue} />
      <rect x="40" y="16" width="14" height="8" fill={COLORS.orange} />
      <rect x="40" y="26" width="14" height="12" fill={COLORS.steelBlue} />

      {/* Straw */}
      <rect x="50" y="4" width="4" height="14" fill={COLORS.burntOrange} />
      <rect x="48" y="2" width="4" height="4" fill={COLORS.burntOrange} />

      {/* Ice cubes hint */}
      <rect x="42" y="28" width="4" height="4" fill={COLORS.white} opacity="0.6" />
      <rect x="48" y="32" width="4" height="4" fill={COLORS.white} opacity="0.6" />
    </svg>
  );
}

/**
 * MapArt - Pixel art map with location pin
 * Represents the location/directions section
 */
export function MapArt() {
  return (
    <svg
      viewBox="0 0 64 32"
      className="w-full h-full"
      style={{ imageRendering: "pixelated" }}
    >
      {/* Map grid lines */}
      <rect x="0" y="0" width="64" height="32" fill={COLORS.darkBlue} />
      <rect x="0" y="8" width="64" height="2" fill={COLORS.steelBlue} opacity="0.5" />
      <rect x="0" y="16" width="64" height="2" fill={COLORS.steelBlue} opacity="0.5" />
      <rect x="0" y="24" width="64" height="2" fill={COLORS.steelBlue} opacity="0.5" />
      <rect x="16" y="0" width="2" height="32" fill={COLORS.steelBlue} opacity="0.5" />
      <rect x="32" y="0" width="2" height="32" fill={COLORS.steelBlue} opacity="0.5" />
      <rect x="48" y="0" width="2" height="32" fill={COLORS.steelBlue} opacity="0.5" />

      {/* Roads */}
      <rect x="20" y="14" width="28" height="4" fill={COLORS.steelBlue} />
      <rect x="30" y="6" width="4" height="20" fill={COLORS.steelBlue} />

      {/* Location pin */}
      <rect x="28" y="4" width="8" height="8" fill={COLORS.burntOrange} />
      <rect x="30" y="2" width="4" height="4" fill={COLORS.burntOrange} />
      <rect x="30" y="12" width="4" height="4" fill={COLORS.burntOrange} />
      <rect x="30" y="6" width="4" height="4" fill={COLORS.orange} />

      {/* "You are here" dot */}
      <rect x="31" y="7" width="2" height="2" fill={COLORS.white} />
    </svg>
  );
}
