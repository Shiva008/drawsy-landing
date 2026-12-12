import { cookies } from "next/headers";
import { z } from "zod";

import {
  assertSameOrigin,
  billingBackend,
  billingSessionCookie,
  checkoutSessionTag,
} from "@/lib/billing/backend";
import { billingPeriod, paidPlan } from "@/lib/billing/plans";

const session = async () => (await cookies()).get(billingSessionCookie)?.value;

const proxyResponse = (response: Response) =>
  new Response(response.body, {
    status: response.status,
    headers: { "content-type": "application/json", "cache-control": "no-store" },
  });

export async function GET() {
  const token = await session();
  if (!token) {
    return Response.json(
      { error: "billing_session_required" },
      { status: 401 },
    );
  }
  return proxyResponse(
    await billingBackend("/v1/billing/subscription", {
      headers: { authorization: `Billing ${token}` },
    }),
  );
}

export async function POST(request: Request) {
  if (!assertSameOrigin(request)) {
    return Response.json({ error: "invalid_origin" }, { status: 403 });
  }
  const token = await session();
  if (!token) {
    return Response.json(
      { error: "billing_session_required" },
      { status: 401 },
    );
  }
  if (request.headers.get("x-checkout-session") !== checkoutSessionTag(token)) {
    return Response.json({ error: "billing_session_changed" }, { status: 412 });
  }
  const input = z
    .object({ plan: paidPlan, period: billingPeriod })
    .safeParse(await request.json().catch(() => null));
  if (!input.success)
    return Response.json({ error: "invalid_request" }, { status: 400 });
  // The backend owns the catalog: the plan name is mapped to a variant id
  // there, and the amount is never taken from the browser.
  return proxyResponse(
    await billingBackend("/v1/billing/recurring-subscriptions", {
      method: "POST",
      headers: {
        authorization: `Billing ${token}`,
        "content-type": "application/json",
      },
      body: JSON.stringify(input.data),
    }),
  );
}
