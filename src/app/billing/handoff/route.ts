import { NextResponse } from "next/server";

import { billingBackend, billingSessionCookie } from "@/lib/billing/backend";
import { billingCountryHeaders } from "@/lib/billing/country";
import { billingSelection, checkoutPath } from "@/lib/billing/plans";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const code = url.searchParams.get("code");
  const manage = url.searchParams.get("returnTo") === "/billing";
  const selection = billingSelection(url.searchParams);
  if (!selection) return NextResponse.redirect(new URL("/pricing", url));
  const { plan, period } = selection;
  const returnTo = manage ? "/billing?from=canvas" : checkoutPath("ready", plan, period) + "&from=canvas";
  const failureUrl = (reason: "invalid" | "expired") =>
    new URL(manage ? "/billing?handoff=" + reason : checkoutPath(reason, plan, period) + "&from=canvas", url);
  if (!code)
    return NextResponse.redirect(failureUrl("invalid"));
  const exchange = await billingBackend("/v1/billing/handoffs/exchange", {
    method: "POST",
    // The country picks rupees for India and dollars elsewhere.
    headers: {
      "content-type": "application/json",
      ...billingCountryHeaders(request),
    },
    body: JSON.stringify({ code }),
  });
  if (!exchange.ok)
    return NextResponse.redirect(failureUrl("expired"));
  const session = (await exchange.json().catch(() => null)) as {
    token: string;
    expiresAt: number;
  };
  if (typeof session?.token !== "string" || !session.token || !Number.isFinite(session.expiresAt) ||
      session.expiresAt <= Date.now()) return NextResponse.redirect(failureUrl("expired"));
  const response = NextResponse.redirect(new URL(returnTo, url));
  response.cookies.set(billingSessionCookie, session.token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    expires: new Date(session.expiresAt),
  });
  return response;
}
