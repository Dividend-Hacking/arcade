/**
 * ArcadeButton Component
 * A reusable button styled like classic arcade cabinet buttons
 * Features 3D press effect with bold borders and pixel-style aesthetics
 *
 * @param children - Button text or content
 * @param variant - Color scheme: "primary" (orange) or "secondary" (blue)
 * @param size - Button size: "sm", "md", or "lg"
 * @param href - Optional link URL (renders as anchor tag)
 * @param onClick - Optional click handler (for button functionality)
 * @param className - Additional CSS classes
 */

interface ArcadeButtonProps {
  children: React.ReactNode;
  variant?: "primary" | "secondary";
  size?: "sm" | "md" | "lg";
  href?: string;
  onClick?: () => void;
  className?: string;
}

export function ArcadeButton({
  children,
  variant = "primary",
  size = "md",
  href,
  onClick,
  className = "",
}: ArcadeButtonProps) {
  // Base styles applied to all buttons - arcade aesthetic with 3D effect
  const baseStyles = `
    arcade-btn
    font-[family-name:var(--font-press-start)]
    inline-block
    text-center
    cursor-pointer
    select-none
  `;

  // Size variants for different use cases (hero CTA vs card buttons)
  const sizeStyles = {
    sm: "px-4 py-2 text-[8px]",
    md: "px-6 py-3 text-[10px]",
    lg: "px-8 py-4 text-xs",
  };

  // Color variants matching the arcade color palette
  const variantStyles = {
    primary: "bg-[var(--bright-orange)] text-[var(--arcade-black)] hover:bg-[var(--burnt-orange)]",
    secondary: "bg-[var(--steel-blue)] text-[var(--arcade-white)] hover:bg-[var(--dark-blue)]",
  };

  // Combine all style classes
  const combinedStyles = `${baseStyles} ${sizeStyles[size]} ${variantStyles[variant]} ${className}`;

  // Render as anchor tag if href provided, otherwise render as button
  if (href) {
    return (
      <a href={href} className={combinedStyles}>
        {children}
      </a>
    );
  }

  return (
    <button onClick={onClick} className={combinedStyles}>
      {children}
    </button>
  );
}
