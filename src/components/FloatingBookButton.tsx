/**
 * FloatingBookButton Component
 * A persistent floating "Book Now" button fixed to the bottom-right corner
 * Opens the BookingModal when clicked with a glowing pulse animation
 */
"use client";

import { useState } from "react";
import { BookingModal } from "./ui/BookingModal";

export function FloatingBookButton() {
  // Track whether the booking modal is open
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      {/* Floating button - fixed position, always visible */}
      <button
        onClick={() => setIsModalOpen(true)}
        className="
          fixed bottom-6 right-6
          z-40
          arcade-btn
          animate-glow-pulse
          bg-[var(--bright-orange)]
          text-[var(--arcade-black)]
          font-[family-name:var(--font-press-start)]
          text-[10px] md:text-xs
          px-4 py-3 md:px-6 md:py-4
          hover:bg-[var(--burnt-orange)]
        "
        aria-label="Open booking form"
      >
        BOOK NOW
      </button>

      {/* Booking modal - controlled by button state */}
      <BookingModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </>
  );
}
