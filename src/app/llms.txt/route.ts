import { absolute, entries, markdownPath, textResponse } from "@/lib/library";
import { brand } from "@/config/brand";

export const dynamic = "force-static";
export function GET() {
  return textResponse(["# " + brand.name, "", "> " + brand.definition, "", "## Public pages", "",
    ...entries.map(page => "- [" + page.title + "](" + absolute(markdownPath(page.path)) + ") — " + page.summary),
  ].join("\n"));
}
