import type { SiteContent } from "@/types/site";
import { defaultContent } from "@/content/default-content";
import { prisma } from "@/lib/db";

export async function getSiteContent(): Promise<SiteContent> {
  if (!process.env.DATABASE_URL) {
    return defaultContent;
  }

  try {
    const record = await prisma.siteContent.findUnique({
      where: { id: 1 },
    });

    if (record?.data && typeof record.data === 'object') {
      return record.data as SiteContent;
    }

    return defaultContent;
  } catch (error) {
    console.warn("Falling back to default content", error);
    return defaultContent;
  }
}

export async function updateSiteContent(data: SiteContent) {
  return prisma.siteContent.upsert({
    where: { id: 1 },
    update: { data },
    create: { id: 1, data },
  });
}
