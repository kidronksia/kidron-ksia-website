// Server-only: asks Cloudflare whether a Turnstile token is genuine.
// Do not import this file from a component marked "use client".

export async function verifyTurnstile(
  token: string,
  ip?: string | null
): Promise<boolean> {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) {
    throw new Error("Missing setting TURNSTILE_SECRET_KEY. Add it to .env.local");
  }
  if (!token) return false;

  const body = new URLSearchParams({ secret, response: token });
  if (ip) body.set("remoteip", ip);

  const response = await fetch(
    "https://challenges.cloudflare.com/turnstile/v0/siteverify",
    { method: "POST", body }
  );
  const result = (await response.json()) as { success?: boolean };
  return result.success === true;
}

// The visitor's address, as passed on by the host
export function clientIp(request: Request): string | null {
  return request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || null;
}