import Image from "next/image";
import Link from "next/link";
import Section from "@/components/site/Section";
import { LanguageSwitcher } from "@/components/site/LanguageSwitcher";
import { getLanguageContent } from "@/lib/i18n";
import type { SiteContent } from "@/types/site";

async function getContent(): Promise<SiteContent> {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000"}/api/content`, {
      next: { revalidate: 60 }, // Revalidate every 60 seconds
    });
    if (res.ok) {
      return res.json();
    }
  } catch (err) {
    console.warn("Error fetching content from API:", err);
  }
  // Fallback to default content
  return getLanguageContent("en");
}

export default async function Home({
  params,
}: Readonly<{
  params: Promise<{ lang: string }>;
}>) {
  const { lang } = await params;
  const content = await getContent();
  const {
    site,
    hero,
    about,
    news,
    events,
    partners,
    board,
    contact,
    timeline,
  } = content;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <header className="sticky top-0 z-40 border-b border-slate-800 bg-slate-900/95 backdrop-blur">
        <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#e52a30]/10">
              <Image src="/logo-red.png" alt="EESTEC LC Sarajevo" width={30} height={30} />
            </div>
            <div className="text-base leading-tight">
              <p className="font-semibold text-white">{site.title}</p>
              <p className="text-xs text-slate-400">LC Sarajevo</p>
            </div>
          </div>
          <nav className="hidden gap-8 text-sm font-medium text-slate-300 md:flex">
            {(site.navigation || []).map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="transition hover:text-white"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="flex gap-3">
            <LanguageSwitcher />
            {hero.primaryCta && (
              <Link
                href={hero.primaryCta.href || "#"}
                className="rounded-lg bg-[#e52a30] px-5 py-2.5 text-xs font-semibold uppercase tracking-wide text-white shadow-lg shadow-[#e52a30]/30 transition hover:bg-[#cf2429]"
              >
                {String(hero.primaryCta.label || "Get Started")}
              </Link>
            )}
          </div>
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-7xl flex-col gap-24 px-6 pb-24 pt-20">
        <section id="home" className="relative overflow-hidden rounded-3xl bg-slate-900 p-20 shadow-lg shadow-[#e52a30]/10">
          <div
            className="absolute inset-0 opacity-50"
            style={{
              backgroundImage:
                "radial-gradient(circle at top left, rgba(229,42,48,0.15), transparent 55%), radial-gradient(circle at 20% 90%, rgba(229,42,48,0.1), transparent 50%)",
            }}
          />
          <div className="relative z-10 grid gap-12 lg:grid-cols-[1.4fr_1fr]">
            <div className="space-y-8">
              <div className="flex flex-wrap gap-2">
                {(hero.badges || []).map((badge) => (
                  <span
                    key={badge.label}
                    className="inline-flex items-center gap-2 rounded-full border border-[#e52a30]/30 bg-[#e52a30]/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-[#ff6b6b]"
                  >
                    <span className="text-sm">{badge.icon}</span>
                    {badge.label}
                  </span>
                ))}
              </div>
              <p className="text-xs uppercase tracking-[0.3em] text-[#ff6b6b]">
                {String(hero.kicker || "")}
              </p>
              <h1 className="text-5xl font-semibold leading-tight text-white md:text-6xl">
                {String(hero.title || "Welcome")}
              </h1>
              <p className="max-w-2xl text-xl text-slate-300">{String(hero.subtitle || "")}</p>
              <div className="flex flex-wrap gap-4 pt-2">
                {hero.primaryCta && (
                  <Link
                    href={hero.primaryCta.href || "#"}
                    className="rounded-full bg-[#e52a30] px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-[#e52a30]/30 transition hover:bg-[#cf2429]"
                  >
                    {String(hero.primaryCta.label || "Get Started")}
                  </Link>
                )}
                {hero.secondaryCta && (
                  <Link
                    href={hero.secondaryCta.href || "#"}
                    className="rounded-full border border-slate-700 px-7 py-3 text-sm font-semibold text-slate-200 transition hover:border-slate-600 hover:bg-slate-800"
                  >
                    {String(hero.secondaryCta.label || "Learn More")}
                  </Link>
                )}
              </div>
            </div>
            <div className="flex flex-col gap-5 rounded-2xl bg-slate-800 p-8">
              <p className="text-sm uppercase text-slate-400">{String(hero.highlight?.title || "")}</p>
              <h3 className="text-2xl font-semibold text-white">
                {String(hero.highlight?.subtitle || "")}
              </h3>
              <p className="text-sm text-slate-300">{String(hero.highlight?.description || "")}</p>
              <div className="grid grid-cols-2 gap-4">
                {(hero.highlight?.stats || []).map((stat) => (
                  <div key={stat.label} className="rounded-xl bg-slate-900 p-4 shadow-sm shadow-black/20">
                    <p className="text-2xl font-semibold text-white">
                      {String(stat.value || "")}
                    </p>
                    <p className="text-xs uppercase text-slate-400">
                      {String(stat.label || "")}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <Section id="news" title={news.title} subtitle={news.subtitle}>
          <div className="grid gap-6 md:grid-cols-3">
            {(news.items || []).map((item, idx) => (
              <Link key={item.id || `news-${idx}`} href={`/${lang}/news/${item.id}`}>
                <div className="group rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-lg shadow-black/30 transition hover:border-[#e52a30] hover:shadow-lg hover:shadow-[#e52a30]/20">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex-1 space-y-3">
                      <div className="inline-flex rounded-full bg-[#e52a30]/10 px-2.5 py-1 text-xs font-semibold text-[#ff6b6b]">
                        {item.tag}
                      </div>
                      <h3 className="font-semibold text-white group-hover:text-[#ff6b6b]">
                        {item.title}
                      </h3>
                      <p className="text-sm text-slate-400 line-clamp-2">
                        {item.excerpt}
                      </p>
                      <div className="flex items-center gap-2 text-xs text-slate-500">
                        <span>{item.date}</span>
                        <span>•</span>
                        <span>{item.author}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </Section>

        <Section id="about" title={about.title} subtitle={about.subtitle}>
          <div className="space-y-6 text-slate-300">
            {(about.paragraphs || []).map((paragraph, idx) => (
              <p key={`para-${idx}`}>{paragraph}</p>
            ))}
          </div>
        </Section>

        <Section id="partners" title={partners.title} subtitle={partners.subtitle}>
          <div className="grid gap-6 md:grid-cols-2">
            {(partners.items || []).map((partner, idx) => (
              <div key={partner.id || `partner-${idx}`} className="flex items-center gap-4 rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-lg shadow-black/30">
                <div className="h-12 w-12 rounded-xl bg-[#e52a30]/10" />
                <div>
                  <p className="text-base font-semibold text-white">{partner.name}</p>
                  <p className="text-sm text-slate-400">{partner.description}</p>
                </div>
              </div>
            ))}
          </div>
        </Section>

        <Section id="events" title={events.title} subtitle={events.subtitle}>
          <div className="grid gap-6 md:grid-cols-2">
            {(events.items || []).map((event, idx) => (
              <Link key={event.id || `event-${idx}`} href={`/${lang}/events/${event.id}`}>
                <div className="group rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-lg shadow-black/30 transition hover:border-[#e52a30] hover:shadow-lg hover:shadow-[#e52a30]/20">
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <div className="inline-flex rounded-full bg-[#e52a30]/10 px-2.5 py-1 text-xs font-semibold text-[#ff6b6b]">
                          {event.tag}
                        </div>
                      </div>
                    </div>
                    <h3 className="font-semibold text-white group-hover:text-[#ff6b6b]">
                      {event.title}
                    </h3>
                    <p className="text-sm text-slate-400 line-clamp-2">
                      {event.excerpt}
                    </p>
                    <div className="flex items-center gap-2 text-xs text-slate-500">
                      <span>📍 {event.location}</span>
                      <span>•</span>
                      <span>{event.date}</span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </Section>

        <Section id="timeline" title={timeline.title} subtitle={timeline.subtitle}>
          <div className="space-y-6">
            {(timeline.items || []).map((item, idx) => (
              <div key={item.id || `timeline-${idx}`} className="flex gap-6 border-l border-slate-800 pl-6">
                <div className="mt-2 h-3 w-3 rounded-full bg-[#e52a30]" />
                <div>
                  <p className="text-xs uppercase text-[#ff6b6b]">{item.date}</p>
                  <h4 className="mt-2 text-lg font-semibold text-white">{item.title}</h4>
                  <p className="mt-2 text-sm text-slate-400">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </Section>

        <Section id="board" title={board.title} subtitle={board.subtitle}>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {(board.members || []).map((member, idx) => (
              <div key={member.id || `member-${idx}`} className="rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-lg shadow-black/30">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#e52a30] text-sm font-semibold text-white">
                    {member.name.split(' ').map((n) => n[0]).join('')}
                  </div>
                  <div>
                    <p className="text-base font-semibold text-white">{member.name}</p>
                    <p className="text-sm text-slate-400">{member.role}</p>
                  </div>
                </div>
                <p className="mt-4 text-sm text-slate-400">{member.bio}</p>
              </div>
            ))}
          </div>
        </Section>

        <Section id="contact" title={contact.title} subtitle={contact.subtitle}>
          <div className="grid gap-8 lg:grid-cols-[1fr_1.2fr]">
            <div className="space-y-4 text-slate-300">
              <div className="space-y-2 text-sm text-slate-400">
                <p>{contact.location}</p>
                <p>{contact.email}</p>
                <p>{contact.phone}</p>
              </div>
            </div>
            <div className="flex min-h-[220px] items-center justify-center rounded-2xl border border-slate-800 bg-slate-900 shadow-lg shadow-black/30">
              <iframe
                width="100%"
                height="100%"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2879.3839834444457!2d18.392866312345678!3d43.85690769999999!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4758c9985a13d5b9%3A0x5ec81e894b445043!2sEESTEC%20LC%20Sarajevo!5e0!3m2!1sen!2sba!4v1707427200000"
                className="rounded-2xl"
              />
            </div>
          </div>
        </Section>
      </main>
    </div>
  );
}
