import Link from "next/link";

type CallToActionProps = {
  heading: string;
  subheading?: string;
  primaryLabel: string;
  primaryHref: string;
  secondaryLabel?: string;
  secondaryHref?: string;
};

export default function CallToAction({
  heading,
  subheading,
  primaryHref,
  primaryLabel,
  secondaryHref,
  secondaryLabel,
}: CallToActionProps) {
  return (
    <section className="mt-16 overflow-hidden rounded-3xl border border-gold/50 bg-gradient-to-r from-navy via-navy to-charcoal px-6 py-10 text-parchment shadow-xl shadow-black/20 lg:px-10">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="space-y-2">
          <h3 className="font-heading text-2xl lg:text-3xl">{heading}</h3>
          {subheading ? <p className="text-sm text-parchment/80">{subheading}</p> : null}
        </div>
        <div className="flex flex-wrap gap-3 text-sm font-semibold">
          <Link
            href={primaryHref}
            className="rounded-full bg-gold px-5 py-3 text-charcoal transition hover:-translate-y-0.5 hover:bg-parchment"
          >
            {primaryLabel}
          </Link>
          {secondaryHref && secondaryLabel ? (
            <Link
              href={secondaryHref}
              className="rounded-full border border-parchment/50 px-5 py-3 text-parchment transition hover:-translate-y-0.5 hover:border-parchment"
            >
              {secondaryLabel}
            </Link>
          ) : null}
        </div>
      </div>
    </section>
  );
}
