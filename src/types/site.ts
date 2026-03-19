export interface NavigationItem {
  label: string;
  href: string;
}

export interface HeroStat {
  label: string;
  value: string;
}

export interface HeroBadge {
  label: string;
  icon: string;
}

export interface HeroHighlight {
  title: string;
  subtitle: string;
  description: string;
  stats: HeroStat[];
}

export interface HeroSection {
  kicker: string;
  title: string;
  subtitle: string;
  primaryCta: { label: string; href: string };
  secondaryCta: { label: string; href: string };
  badges: HeroBadge[];
  highlight: HeroHighlight;
}

export interface NewsItem {
  id: string;
  title: string;
  excerpt: string;
  fullContent: string;
  date: string;
  tag: string;
  author: string;
  image?: string;
  images?: string[];
}

export interface EventItem {
  id: string;
  title: string;
  excerpt: string;
  fullContent: string;
  date: string;
  location: string;
  tag: string;
  image?: string;
  images?: string[];
}

export interface PartnerItem {
  id: string;
  name: string;
  description: string;
}

export interface TimelineItem {
  id?: string;
  title: string;
  description: string;
  date: string;
}

export interface BoardMember {
  id: string;
  name: string;
  role: string;
  email: string;
  bio: string;
}

export interface SiteContent {
  site: {
    title: string;
    description: string;
    navigation: NavigationItem[];
  };
  hero: HeroSection;
  about: {
    title: string;
    subtitle: string;
    paragraphs: string[];
    highlights: {
      eyebrow: string;
      title: string;
      description: string;
    }[];
  };
  news: {
    title: string;
    subtitle: string;
    items: NewsItem[];
  };
  events: {
    title: string;
    subtitle: string;
    items: EventItem[];
  };
  partners: {
    title: string;
    subtitle: string;
    items: PartnerItem[];
  };
  timeline: {
    title: string;
    subtitle: string;
    items: TimelineItem[];
  };
  board: {
    title: string;
    subtitle: string;
    members: BoardMember[];
  };
  contact: {
    title: string;
    subtitle: string;
    location: string;
    email: string;
    phone: string;
  };
}
