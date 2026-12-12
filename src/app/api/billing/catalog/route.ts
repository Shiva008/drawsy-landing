import { cookies } from "next/headers";
import { billingBackend, billingSessionCookie, checkoutSessionTag } from "@/lib/billing/backend";
import { billingCountryHeaders } from "@/lib/billing/country";

export async function GET(request: Request) {
  const checkout = new URL(request.url).searchParams.get("checkout") === "1";
  let response: Response;
  const headers = new Headers({ "content-type": "application/json", "cache-control": "no-store" });
  if (checkout) {
    const token = (await cookies()).get(billingSessionCookie)?.value;
    if (!token) {
      return Response.json(
        { error: "billing_session_required" },
        { status: 401, headers: { "cache-control": "no-store" } },
      );
    }
    headers.set("x-checkout-session", checkoutSessionTag(token));
    response = await billingBackend("/v1/billing/checkout/catalog", {
      headers: { authorization: `Billing ${token}` },
    });
  } else {
    response = await billingBackend("/v1/billing/catalog", {
      headers: billingCountryHeaders(request),
    });
  }
  return new Response(response.body, {
    status: response.status,
    headers,
  });
}
