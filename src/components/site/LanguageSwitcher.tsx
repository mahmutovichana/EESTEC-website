'use client';

import Link from "next/link";
import { usePathname } from "next/navigation";

export function LanguageSwitcher() {
  const pathname = usePathname();

  const currentLang = pathname.startsWith('/bhs') ? 'bhs' : 'en';
  const otherLang = currentLang === 'en' ? 'bhs' : 'en';
  const otherLangLabel = otherLang === 'en' ? 'EN' : 'BS';

  const getOtherLangPath = () => {
    const basePath = pathname.replace(/^\/(en|bhs)/, '');
    return `/${otherLang}${basePath || ''}`;
  };

  return (
    <Link
      href={getOtherLangPath()}
      className="rounded-lg border border-slate-700 px-3.5 py-2 text-xs font-semibold uppercase tracking-wide text-slate-200 transition hover:border-slate-600 hover:bg-slate-800"
      title={`Switch to ${otherLangLabel}`}
    >
      {otherLangLabel}
    </Link>
  );
}
