import Image from "next/image";

type SiteLogoProps = {
  className?: string;
  variant?: "combined" | "image" | "text";
  tone?: "light" | "dark";
};

export default function SiteLogo({
  className = "",
  variant = "combined",
  tone = "light",
}: SiteLogoProps) {
  const isLight = tone === "light";
  const textColor = isLight ? "text-navy" : "text-parchment";
  const accentColor = isLight ? "text-gold" : "text-gold";

  if (variant === "image") {
    return (
      <div className={`inline-flex items-center ${className}`} aria-label="Calderon Law Firm">
        <Image
          src="/logo2.svg"
          alt="Calderon Law Firm logo"
          width={200}
          height={64}
          priority
          className="h-auto w-auto max-h-16"
        />
      </div>
    );
  }

  if (variant === "text") {
    return (
      <div className={`flex items-baseline ${className}`} aria-label="Calderon Law Firm">
        <span className={`font-heading text-xl tracking-[0.08em] ${textColor}`}>
          Eddie R. Calderon Jr.
        </span>
        <span className={`text-sm font-semibold uppercase tracking-[0.24em] ${accentColor}`}>
          Law Firm
        </span>
      </div>
    );
  }

  return (
    <div className={`flex items-center gap-3 ${className}`} aria-label="Calderon Law Firm">
      <Image
        src="/logo2.svg"
        alt="Calderon Law Firm emblem"
        width={72}
        height={72}
        priority
        className="h-auto w-16 max-h-16"
      />
      <div className="flex items-baseline">
        <span className={`font-heading text-xl tracking-[0.08em] ${textColor}`}>
          Eddie R. Calderon Jr.
        </span>
        <span className={`text-sm font-semibold uppercase tracking-[0.24em] ${accentColor}`}>
          Law Firm
        </span>
      </div>
    </div>
  );
}
