import { entries, markdown, markdownPath, textResponse } from "@/lib/library";

export const dynamicParams = false;
export const dynamic = "force-static";
export function generateStaticParams() {
  return entries.map(entry => ({ path: markdownPath(entry.path).slice(1,-3).split("/") }));
}
export async function GET(_: Request, { params }: { params: Promise<{ path: string[] }> }) {
  const slug = (await params).path.join("/");
  const path = slug === "index" ? "/" : "/" + slug;
  if (!entries.some(entry => entry.path === path)) return new Response(null, { status: 404 });
  return textResponse(await markdown(path), "markdown");
}
