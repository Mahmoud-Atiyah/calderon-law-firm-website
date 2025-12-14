import Link from "next/link";

type PracticeAreaCardProps = {
  title: string;
  summary: string;
  href: string;
  className?: string;
};

export default function PracticeAreaCard({
  title,
  summary,
  href,
  className = "",
}: PracticeAreaCardProps) {
  return (
    <Link
      href={href}
      className={`group block rounded-2xl border border-gray/70 bg-white/80 p-5 shadow-md shadow-black/5 transition hover:-translate-y-1 hover:border-gold hover:shadow-lg hover:shadow-gold/20 ${className}`}
    >
      <div className="flex items-center justify-between gap-4">
        <h3 className="font-heading text-xl text-navy">{title}</h3>
        <span className="rounded-full bg-gold/20 px-3 py-1 text-xs font-semibold text-navy">
          Learn more
        </span>
      </div>
      <p className="mt-3 text-sm leading-6 text-charcoal/80">{summary}</p>
    </Link>
  );
}
