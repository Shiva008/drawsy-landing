import { redirect } from "next/navigation";
import { siteConfig } from "@/config/site";

// Older canvas builds send an auth handoff to this bookmark.
export default async function ProfilePage({ searchParams }: {
  searchParams: Promise<{ handoff?: string }>;
}) {
  const { handoff } = await searchParams;
  if (typeof handoff === "string" && handoff) {
    const target = new URL(siteConfig.appUrl);
    target.searchParams.set("drawsy_auth_handoff", handoff);
    redirect(target.href);
  }
  redirect(siteConfig.appUrl);
}
