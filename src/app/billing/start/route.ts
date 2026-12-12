import { NextResponse } from "next/server";
import { billingSelection, checkoutPath } from "@/lib/billing/plans";

export function GET(request: Request) {
  const url = new URL(request.url);
  const selection = billingSelection(url.searchParams);
  const path = selection ? checkoutPath("start", selection.plan, selection.period) : "/pricing";
  return NextResponse.redirect(new URL(path, url));
}
