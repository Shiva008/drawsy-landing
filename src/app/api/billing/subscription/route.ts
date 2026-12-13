import { cookies } from "next/headers";
import { z } from "zod";

import {
  assertSameOrigin,
  billingBackend,
  billingSessionCookie,
  checkoutSessionTag,
} from "@/lib/billing/backend";
import { billingPeriod, paidPlan } from "@/lib/billing/plans";
import { billingAccount } from "@/lib/billing/client";
import { canCancel, renewalKey } from "@/lib/billing/renewal";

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
  const response = proxyResponse(await billingBackend("/v1/billing/subscription", {
    headers: { authorization: `Billing ${token}` },
  }));
  if (response.ok) response.headers.set("x-checkout-session", checkoutSessionTag(token));
  return response;
}

export async function DELETE(request: Request) {
  if (!assertSameOrigin(request)) return Response.json({ error: "invalid_origin" }, { status: 403 });
  const token = await session();
  if (!token) return Response.json({ error: "billing_session_required" }, { status: 401 });
  const changed = () => Response.json({ error: "subscription_changed" }, { status: 412 });
  if (request.headers.get("x-checkout-session") !== checkoutSessionTag(token)) return changed();

  // The cancellation endpoint acts on the current subscription. Recheck the
  // reviewed subscription before forwarding a confirmed cancellation.
  const headers = { authorization: `Billing ${token}` };
  const current = await billingBackend("/v1/billing/subscription", { headers });
  if (!current.ok) return proxyResponse(current);
  const data = billingAccount.safeParse(await current.json().catch(() => null));
  const recurring = data.data?.recurring;
  if (!recurring || !canCancel(recurring) ||
      renewalKey(recurring) !== request.headers.get("x-reviewed-renewal")) return changed();
  const cancelled = await billingBackend("/v1/billing/subscription/cancel", { method: "POST", headers });
  if (!cancelled.ok) return proxyResponse(cancelled);
  // Read back the authoritative record, even if the mutation returned only an acknowledgement.
  return proxyResponse(await billingBackend("/v1/billing/subscription", { headers }));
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
