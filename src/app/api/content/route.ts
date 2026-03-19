import { NextResponse } from "next/server";
import { getSiteContent, updateSiteContent } from "@/lib/site-content";
import { defaultContent } from "@/content/default-content";

export async function GET() {
  try {
    let content = await getSiteContent();
    
    // Initialize with default content if empty/invalid
    if (!content || !content.site) {
      await updateSiteContent(defaultContent);
      content = defaultContent;
    }
    
    return NextResponse.json(content);
  } catch (error) {
    console.error("Error fetching content:", error);
    return NextResponse.json(defaultContent);
  }
}
