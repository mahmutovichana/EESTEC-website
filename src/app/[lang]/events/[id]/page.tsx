import Link from "next/link";
import Image from "next/image";
import { getLanguageContent } from "@/lib/i18n";

export default async function EventDetailPage({
  params,
}: Readonly<{
  params: Promise<{ lang: string; id: string }>;
}>) {
  const { lang, id } = await params;
  const content = getLanguageContent(lang);
  const eventItem = content.events.items.find((item) => item.id === id);

  if (!eventItem) {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-100">
        <header className="sticky top-0 z-40 border-b border-slate-800 bg-slate-900/95 backdrop-blur">
          <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-4">
            <Link href={`/${lang}`} className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#e52a30]/10">
                <Image src="/logo-red.png" alt="EESTEC LC Sarajevo" width={30} height={30} />
              </div>
              <div className="text-base leading-tight">
                <p className="font-semibold text-white">{content.site.title}</p>
                <p className="text-xs text-slate-400">LC Sarajevo</p>
              </div>
            </Link>
          </div>
        </header>
        <main className="mx-auto flex w-full max-w-2xl flex-col gap-12 px-6 py-24">
          <div className="text-center">
            <h1 className="text-3xl font-semibold text-white">Not found</h1>
            <p className="mt-4 text-slate-400">This event doesn't exist.</p>
            <Link href={`/${lang}#events`} className="mt-6 inline-block text-[#ff6b6b] hover:underline">
              ← Back to events
            </Link>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <header className="sticky top-0 z-40 border-b border-slate-800 bg-slate-900/95 backdrop-blur">
        <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-4">
          <Link href={`/${lang}`} className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#e52a30]/10">
              <Image src="/logo-red.png" alt="EESTEC LC Sarajevo" width={30} height={30} />
            </div>
            <div className="text-base leading-tight">
              <p className="font-semibold text-white">{content.site.title}</p>
              <p className="text-xs text-slate-400">LC Sarajevo</p>
            </div>
          </Link>
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-2xl flex-col gap-12 px-6 py-24">
        <div>
          <Link href={`/${lang}#events`} className="text-sm text-[#ff6b6b] hover:underline">
            ← Back to events
          </Link>
          <article className="mt-8 space-y-8">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <span className="rounded-full bg-[#e52a30]/10 px-3 py-1 text-xs font-semibold text-[#ff6b6b]">
                  {eventItem.tag}
                </span>
                <time className="text-sm text-slate-400">{eventItem.date}</time>
              </div>
              <h1 className="text-4xl font-semibold leading-tight text-white">
                {eventItem.title}
              </h1>
              <div className="flex items-center gap-2 text-slate-400">
                <span className="text-sm">📍</span>
                <span>{eventItem.location}</span>
              </div>
            </div>

            {eventItem.images && eventItem.images.length > 0 && (
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {eventItem.images.map((imgSrc, idx) => (
                  <div key={idx} className="overflow-hidden rounded-2xl border border-slate-800">
                    <img
                      src={imgSrc}
                      alt={`Slika ${idx + 1}`}
                      className="h-48 w-full object-cover hover:scale-105 transition duration-300"
                    />
                  </div>
                ))}
              </div>
            )}

            <div className="prose prose-invert prose-slate max-w-none">
              <div className="space-y-6 text-slate-300">
                {eventItem.fullContent.split('\n\n').map((paragraph, idx) => {
                  if (paragraph.startsWith('## ')) {
                    return (
                      <h2 key={idx} className="mt-8 text-2xl font-semibold text-white">
                        {paragraph.replace('## ', '')}
                      </h2>
                    );
                  }
                  if (paragraph.startsWith('# ')) {
                    return (
                      <h1 key={idx} className="mt-8 text-3xl font-semibold text-white">
                        {paragraph.replace('# ', '')}
                      </h1>
                    );
                  }
                  if (paragraph.startsWith('- ')) {
                    const items = paragraph.split('\n').filter(line => line.startsWith('- '));
                    return (
                      <ul key={idx} className="list-inside list-disc space-y-2">
                        {items.map((item, i) => (
                          <li key={i} className="text-slate-300">
                            {item.replace('- ', '')}
                          </li>
                        ))}
                      </ul>
                    );
                  }
                  return (
                    <p key={idx} className="text-slate-300 leading-relaxed">
                      {paragraph}
                    </p>
                  );
                })}
              </div>
            </div>
          </article>
        </div>

        <div className="border-t border-slate-800 pt-8">
          <Link
            href={`/${lang}#events`}
            className="inline-block rounded-full border border-slate-700 px-6 py-3 text-sm font-semibold text-slate-200 transition hover:border-slate-600 hover:bg-slate-800"
          >
            ← Back to all events
          </Link>
        </div>
      </main>
    </div>
  );
}
