import Image from "next/image";

type LogoProps = {
  className?: string;
  tone?: "light" | "dark";
};

export default function Logo({ className = "", tone = "light" }: LogoProps) {
  const textColor =
    tone === "dark" ? "text-[var(--color-cream)]" : "text-[var(--color-ink)]";
  const mutedColor =
    tone === "dark" ? "text-[var(--color-cloud)]" : "text-[var(--color-fog)]";

  return (
    <div className={`flex items-center gap-3 ${textColor} ${className}`}>
      <div className="relative flex h-14 w-14 items-center justify-center overflow-hidden rounded-xl bg-[var(--color-cream)] ring-1 ring-black/5 shadow-lg shadow-black/10">
        <Image
          src="/logo2.svg"
          alt="Eddie Calderon logo"
          width={96}
          height={96}
          className="h-12 w-12 object-contain"
          priority
        />
      </div>
      <div className="leading-tight">
        <p className={`text-xs uppercase tracking-[0.28em] ${mutedColor}`}>
          Law Office of
        </p>
        <p className="font-heading text-lg">Eddie Calderon</p>
      </div>
    </div>
  );
}
