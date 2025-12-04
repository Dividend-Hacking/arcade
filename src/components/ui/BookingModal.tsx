/**
 * BookingModal Component
 * A retro arcade-themed modal for fake booking submissions
 * Features form fields for name, email, and date with success confirmation
 *
 * @param isOpen - Whether the modal is visible
 * @param onClose - Callback to close the modal
 */
"use client";

import { useState, useEffect } from "react";
import { ArcadeButton } from "./ArcadeButton";

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function BookingModal({ isOpen, onClose }: BookingModalProps) {
  // Form state for user inputs
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    date: "",
  });

  // Track whether booking was submitted successfully
  const [isSuccess, setIsSuccess] = useState(false);

  // Handle escape key to close modal
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    if (isOpen) {
      document.addEventListener("keydown", handleEscape);
      // Prevent body scroll when modal is open
      document.body.style.overflow = "hidden";
    }

    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "unset";
    };
  }, [isOpen, onClose]);

  // Reset form when modal closes
  useEffect(() => {
    if (!isOpen) {
      setFormData({ name: "", email: "", date: "" });
      setIsSuccess(false);
    }
  }, [isOpen]);

  // Handle form input changes
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Handle form submission - shows success message then auto-closes
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSuccess(true);

    // Auto-close after showing success message
    setTimeout(() => {
      onClose();
    }, 2000);
  };

  // Don't render anything if modal is closed
  if (!isOpen) return null;

  return (
    // Backdrop overlay - click to close
    <div
      className="
        fixed inset-0 z-50
        bg-black/80 backdrop-blur-sm
        flex items-center justify-center
        p-4
      "
      onClick={onClose}
    >
      {/* Modal container - stop click propagation to prevent backdrop close */}
      <div
        className="
          retro-card
          w-full max-w-md
          p-6 md:p-8
          relative
        "
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button (X) in corner */}
        <button
          onClick={onClose}
          className="
            absolute top-4 right-4
            font-[family-name:var(--font-press-start)]
            text-[var(--bright-orange)]
            text-sm
            hover:text-[var(--arcade-yellow)]
            transition-colors
          "
          aria-label="Close modal"
        >
          ✕
        </button>

        {/* Success state - shown after form submission */}
        {isSuccess ? (
          <div className="text-center py-8">
            <h2
              className="
                font-[family-name:var(--font-press-start)]
                text-lg md:text-xl
                text-[var(--bright-orange)]
                animate-flicker
                mb-4
              "
            >
              BOOKING CONFIRMED!
            </h2>
            <p
              className="
                font-[family-name:var(--font-vt323)]
                text-xl
                text-[var(--arcade-white)]
                mb-2
              "
            >
              GET READY TO PLAY!
            </p>
            <p
              className="
                font-[family-name:var(--font-vt323)]
                text-lg
                text-[var(--steel-blue)]
              "
            >
              See you at RETRO ZONE!
            </p>
          </div>
        ) : (
          // Form state - initial view
          <>
            {/* Modal title */}
            <h2
              className="
                font-[family-name:var(--font-press-start)]
                text-sm md:text-base
                text-[var(--bright-orange)]
                text-center
                mb-6
              "
            >
              BOOK YOUR VISIT
            </h2>

            {/* Booking form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Name field */}
              <div>
                <label
                  htmlFor="name"
                  className="
                    block
                    font-[family-name:var(--font-vt323)]
                    text-lg
                    text-[var(--arcade-white)]
                    mb-1
                  "
                >
                  PLAYER NAME
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="ENTER YOUR NAME"
                  className="
                    w-full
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
              </div>

              {/* Email field */}
              <div>
                <label
                  htmlFor="email"
                  className="
                    block
                    font-[family-name:var(--font-vt323)]
                    text-lg
                    text-[var(--arcade-white)]
                    mb-1
                  "
                >
                  EMAIL ADDRESS
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="YOUR@EMAIL.COM"
                  className="
                    w-full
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
              </div>

              {/* Date field */}
              <div>
                <label
                  htmlFor="date"
                  className="
                    block
                    font-[family-name:var(--font-vt323)]
                    text-lg
                    text-[var(--arcade-white)]
                    mb-1
                  "
                >
                  PREFERRED DATE
                </label>
                <input
                  type="date"
                  id="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  required
                  className="
                    w-full
                    bg-[var(--dark-blue)]
                    border-2 border-[var(--bright-orange)]
                    text-[var(--arcade-white)]
                    font-[family-name:var(--font-vt323)]
                    text-lg
                    px-4 py-2
                    focus:outline-none
                    focus:border-[var(--arcade-yellow)]
                    [color-scheme:dark]
                  "
                />
              </div>

              {/* Submit button */}
              <div className="pt-4">
                <ArcadeButton
                  variant="primary"
                  size="md"
                  className="w-full"
                >
                  INSERT COIN
                </ArcadeButton>
              </div>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
