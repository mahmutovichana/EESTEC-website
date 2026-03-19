interface CardProps {
  title: string;
  description: string;
  tag?: string;
  meta?: string;
}

export default function Card({ title, description, tag, meta }: CardProps) {
  return (
    <article className="flex h-full flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-6 shadow-lg shadow-black/5">
      <div className="flex items-center justify-between text-xs uppercase text-slate-500">
        {tag ? <span>{tag}</span> : <span />}
        {meta ? <span>{meta}</span> : null}
      </div>
      <h3 className="text-xl font-semibold text-slate-900">{title}</h3>
      <p className="text-base text-slate-600">{description}</p>
      <span className="mt-auto text-xs font-semibold uppercase tracking-wide text-[#e52a30]">
        Read more
      </span>
    </article>
  );
}
