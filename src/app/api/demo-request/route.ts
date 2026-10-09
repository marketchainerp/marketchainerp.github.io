import { NextResponse } from "next/server";

type DemoRequest = {
  name: string;
  email: string;
  businessName: string;
  message: string;
};

function isDemoRequest(value: unknown): value is DemoRequest {
  if (!value || typeof value !== "object") return false;
  const request = value as Record<string, unknown>;
  return (
    typeof request.name === "string" && request.name.trim().length > 0 && request.name.length <= 100 &&
    typeof request.email === "string" && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(request.email.trim()) && request.email.length <= 254 &&
    typeof request.businessName === "string" && request.businessName.trim().length > 0 && request.businessName.length <= 120 &&
    typeof request.message === "string" && request.message.length <= 1000
  );
}

export async function POST(request: Request) {
  const destination = process.env.MARKETCHAIN_DEMO_REQUEST_URL;
  if (!destination) {
    return NextResponse.json(
      { error: "Guided demo requests are not available yet. Please try again later." },
      { status: 503 }
    );
  }

  let url: URL;
  try {
    url = new URL(destination);
    if (url.protocol !== "https:" && url.protocol !== "http:") throw new Error("Invalid protocol");
  } catch {
    return NextResponse.json({ error: "Demo request delivery is not configured correctly." }, { status: 503 });
  }

  const body: unknown = await request.json().catch(() => null);
  if (!isDemoRequest(body)) {
    return NextResponse.json({ error: "Enter your name, a valid email, and business name." }, { status: 400 });
  }

  try {
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: body.name.trim(),
        email: body.email.trim(),
        businessName: body.businessName.trim(),
        message: body.message.trim(),
      }),
      cache: "no-store",
      signal: AbortSignal.timeout(10000),
    });
    if (!response.ok) throw new Error("Delivery failed");
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { error: "We could not send your request. Please try again later." },
      { status: 502 }
    );
  }
}
