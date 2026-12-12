import { z } from "zod";

import { assertSameOrigin, authBackend } from "@/lib/auth/backend";

const input = z.object({ idToken: z.string().min(20).max(16_384) });

export async function POST(request: Request) {
  if (!assertSameOrigin(request)) {
    return Response.json({ error: "invalid_origin" }, { status: 403 });
  }
  const parsed = input.safeParse(await request.json().catch(() => null));
  if (!parsed.success) {
    return Response.json({ error: "invalid_request" }, { status: 400 });
  }
  const response = await authBackend("/v1/auth/handoffs", {
    method: "POST",
    headers: { authorization: `Bearer ${parsed.data.idToken}` },
  });
  if (!response.ok) {
    return new Response(response.body, {
      status: response.status,
      headers: { "content-type": "application/json" },
    });
  }
  const handoff = (await response.json()) as {
    code: string;
    expiresAt: number;
  };
  return Response.json(
    { handoffCode: handoff.code, expiresAt: handoff.expiresAt },
    { headers: { "cache-control": "no-store" } },
  );
}
