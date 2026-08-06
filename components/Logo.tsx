import Image from "next/image";

interface LogoProps {
  /** Diameter of the circular container in pixels. */
  size?: number;
  /** Render the "TRACE" wordmark beside the mark. */
  showWordmark?: boolean;
  /** Tailwind size class for the wordmark, e.g. "text-2xl". */
  wordmarkClassName?: string;
  className?: string;
}

/**
 * TRACE mark inside a rounded (circular) container.
 *
 * The source artwork is a square PNG on a white field, so the container
 * clips it to a circle, fills the corners with white and adds a lime ring
 * consistent with the Liquid Forest design system.
 */
export default function Logo({
  size = 40,
  showWordmark = false,
  wordmarkClassName = "text-2xl",
  className = "",
}: LogoProps) {
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <span
        className="relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-white ring-1 ring-[var(--color-primary)]/40 shadow-[0_0_12px_rgba(132,204,22,0.25)]"
        style={{ width: size, height: size }}
      >
        <Image
          src="/Logo.png"
          alt="TRACE Logo"
          width={size}
          height={size}
          priority
          className="h-full w-full scale-110 object-cover"
        />
      </span>
      {showWordmark && (
        <span
          className={`font-heading font-bold text-[var(--color-primary)] ${wordmarkClassName}`}
        >
          TRACE
        </span>
      )}
    </span>
  );
}
