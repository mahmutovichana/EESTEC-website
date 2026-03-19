# I18n (Internationalization) Setup

## Kako radi sustav jezika

Stranica sada koristi dinamičke rute sa parametrom `[lang]` koji podržava dva jezika:
- **EN** - Engleski (engleska verzija)
- **BS** - Bosanski/Hrvatski

### Struktura

```
src/
├── app/
│   ├── layout.tsx                    # Root layout koji redirektuje na /en
│   ├── page.tsx                      # Stara stranica (sada nekorištena)
│   └── [lang]/
│       ├── layout.tsx               # Dinamički layout sa jezičnom podrškom
│       ├── page.tsx                 # Glavna stranica sa jezičnom podrrškom
│       └── admin/
│           ├── layout.tsx           # Admin layout
│           ├── page.tsx             # Admin stranica
│           └── sign-in/
│               └── page.tsx         # Sign-in stranica
├── components/
│   └── site/
│       └── LanguageSwitcher.tsx      # Komponenta za izbor jezika
├── content/
│   └── translations/
│       ├── en.ts                    # Engleski sadržaj
│       └── bs.ts                    # Bosanski/Hrvatski sadržaj
└── lib/
    └── i18n.ts                      # Utility funkcije za jezike
```

### Kako se koristi

1. **Root URL** (`/`) automatski redirektuje na `/en`

2. **URL-ovi sa jezicima:**
   - `/en` - Stranica na engleskom
   - `/bhs` - Stranica na bosanskom/hrvatskom
   - `/en/admin` - Admin panel na engleskom
   - `/bhs/admin` - Admin panel na bosanskom/hrvatskom

3. **LanguageSwitcher komponenta** - Nalazi se u navigacijskom baru i omogućava prebacivanje između jezika

### Dodavanje novog jezika

1. Kreiraj novu datoteku u `src/content/translations/[lang].ts` (npr. `fr.ts` za francuski)
2. Kopira strukturu sa `en.ts` ili `bs.ts`
3. Ažuriraj `src/lib/i18n.ts` u `getLanguageContent()` funkciji:

```typescript
export function getLanguageContent(lang: string): SiteContent {
  switch (lang) {
    case "fr":
      return frContent;
    case "bhs":
      return bsContent;
    case "en":
    default:
      return enContent;
  }
}

export function isValidLanguage(lang: string): boolean {
  return ["en", "bhs", "fr"].includes(lang);
}
```

### Kako funkcionira

- Layout u `[lang]/layout.tsx` prima `lang` parametar iz URL-a
- `page.tsx` koristi `getLanguageContent(lang)` da učita pravilan sadržaj
- `LanguageSwitcher.tsx` dinamički generiše link na drugi jezik zadržavajući ostatak URL-a
- Middleware redirektuje stare `/admin` rute na `/en/admin`

### Napomene

- Svaki jezik ima potpuno odvojen set sadržaja u `src/content/translations/`
- Struktura podataka (`SiteContent` tip) je ista za sve jezike
- `lang` parametar može biti: `en` ili `bhs`
