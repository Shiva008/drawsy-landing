import { z } from "zod";
import { assertSameOrigin, authBackend } from "@/lib/auth/backend";
import { currentAccess } from "@/lib/billing/entitlement";

const input = z.object({ idToken: z.string().min(20).max(16_384) });
const headers = { "cache-control": "private, no-store" };

export async function POST(request: Request) {
  if (!assertSameOrigin(request)) return new Response(null, { status: 403, headers });
  const body = input.safeParse(await request.json().catch(() => null));
  if (!body.success) return new Response(null, { status: 400, headers });

  // Bind this read to the signed-in user without replacing another tab's checkout cookie.
  const response = await authBackend("/v1/me", {
    headers: { authorization: "Bearer " + body.data.idToken },
    signal: AbortSignal.timeout(8000),
  });
  if (!response.ok) return new Response(null, { status: response.status, headers });
  try {
    return Response.json(currentAccess(await response.json()), { headers });
  } catch {
    return new Response(null, { status: 502, headers });
  }
}
