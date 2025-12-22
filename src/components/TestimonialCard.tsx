type TestimonialCardProps = {
  quote: string;
  name: string;
  context?: string;
  className?: string;
};

export default function TestimonialCard({ quote, name, context, className }: TestimonialCardProps) {
  return (
    <div
      className={`flex h-full flex-col rounded-2xl border border-gray/60 bg-white/90 p-5 shadow-md shadow-black/5 ${className ?? ""}`}
    >
      <p className="text-sm leading-6 text-charcoal/85">
        &ldquo;{quote}&rdquo;
      </p>
      <div className="mt-4 text-xs font-semibold uppercase tracking-[0.2em] text-navy">
        {name}
      </div>
      {context ? <p className="mt-1 text-xs text-charcoal/70">{context}</p> : null}
    </div>
  );
}
