type PageHeaderProps = {
  title: string;
  description?: string;
};

export default function PageHeader({ title, description }: PageHeaderProps) {
  return (
    <header className="mx-auto mb-10 max-w-5xl px-6 text-center lg:mb-14 lg:text-left">
      <p className="text-xs uppercase tracking-[0.28em] text-gold">Calderon Law Firm</p>
      <h1 className="mt-3 font-heading text-3xl text-navy sm:text-4xl">{title}</h1>
      {description ? (
        <p className="mt-3 text-base leading-7 text-charcoal/80">{description}</p>
      ) : null}
    </header>
  );
}
