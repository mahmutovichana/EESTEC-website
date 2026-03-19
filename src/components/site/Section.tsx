interface SectionProps {
  id: string;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}

export default function Section({ id, title, subtitle, children }: SectionProps) {
  return (
    <section id={id} className="space-y-6">
      <div className="space-y-2">
        <p className="text-xs uppercase tracking-[0.3em] text-[#e52a30]">{title}</p>
        {subtitle ? (
          <h2 className="text-3xl font-semibold text-slate-900 md:text-4xl">
            {subtitle}
          </h2>
        ) : null}
      </div>
      {children}
    </section>
  );
}
