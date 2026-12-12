import { absolute, entries, markdown, textResponse } from "@/lib/library";

export const dynamic = "force-static";
export async function GET() {
  const sections = await Promise.all(entries.map(async page =>
    absolute(page.path) + "\n\n" + await markdown(page.path)));
  return textResponse(sections.join("\n\n---\n\n"));
}
