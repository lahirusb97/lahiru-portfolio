import Image from "next/image";

// Real photo (background removed) in a circle. The photo's cropped shirt edges
// fall outside the circle, so the clip hides them. Decorative glow + ring sit
// behind it and follow the theme.

export default function Portrait({
  className = "",
  priority = false,
  alt = "Lahiru Shiran",
}: {
  className?: string;
  priority?: boolean;
  alt?: string;
}) {
  return (
    <div className={`relative mx-auto aspect-square ${className}`}>
      {/* glow */}
      <div
        aria-hidden="true"
        className="absolute inset-[-12%] rounded-full bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--color-accent)_22%,transparent),transparent)]"
      />
      {/* circle */}
      <div className="absolute inset-0 overflow-hidden rounded-full border border-line bg-gradient-to-b from-card to-page">
        <Image
          src="/images/lahiru.webp"
          alt={alt}
          width={600}
          height={600}
          priority={priority}
          sizes="(min-width: 1024px) 480px, 80vw"
          className="absolute bottom-[-6%] left-[-19.5%] h-auto w-[118%] max-w-none origin-[45%_40%] -rotate-[8deg]"
        />
      </div>
    </div>
  );
}
