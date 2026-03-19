import type { SiteContent } from "@/types/site";
import { defaultContent } from "@/content/default-content";

export function getLanguageContent(lang: string): SiteContent {
  // All content comes from database via API now
  // This function serves as fallback
  return defaultContent;
}

export function isValidLanguage(lang: string): boolean {
  return ["en", "bhs"].includes(lang);
}
