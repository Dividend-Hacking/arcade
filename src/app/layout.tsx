import type { Metadata } from "next";
import { Press_Start_2P, Bangers, VT323 } from "next/font/google";
import "./globals.css";

/**
 * Press Start 2P - Pixel-style font for arcade headlines
 * Used for main titles and navigation to create authentic 90s arcade feel
 */
const pressStart = Press_Start_2P({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-press-start",
});

/**
 * Bangers - Bold comic-book style font
 * Used for subheadings and taglines with high impact
 */
const bangers = Bangers({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-bangers",
});

/**
 * VT323 - Retro terminal/arcade screen font
 * Used for body text to maintain consistent retro aesthetic
 */
const vt323 = VT323({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-vt323",
});

/**
 * Metadata for SEO and social sharing
 * Describes the Chill Out Arcade entertainment center
 */
export const metadata: Metadata = {
  title: "CHILL OUT ARCADE | Arcade • Laser Tag • VR • Mini Golf",
  description:
    "Level up your fun at CHILL OUT ARCADE! Classic arcade games, laser tag battles, immersive VR experiences, and outdoor mini golf. The ultimate entertainment destination.",
  keywords: [
    "arcade",
    "laser tag",
    "VR",
    "virtual reality",
    "mini golf",
    "entertainment center",
    "family fun",
    "retro games",
  ],
};

/**
 * Root Layout Component
 * Wraps all pages with consistent fonts and styling
 * Applies arcade fonts via CSS variables for use throughout the app
 */
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${pressStart.variable} ${bangers.variable} ${vt323.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
