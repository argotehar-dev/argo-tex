import { NextRequest, NextResponse } from "next/server";

type ContactPayload = {
  nombre?: string;
  negocio?: string;
  whatsapp?: string;
  objetivo?: string;
};

export async function POST(request: NextRequest) {
  let body: ContactPayload;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "invalid body" }, { status: 400 });
  }

  const { nombre, negocio, whatsapp, objetivo } = body;
  if (!nombre || !negocio || !whatsapp || !objetivo) {
    return NextResponse.json({ error: "missing fields" }, { status: 400 });
  }

  const webhookUrl = process.env.CONTACT_WEBHOOK_URL;
  if (!webhookUrl) {
    console.error("CONTACT_WEBHOOK_URL is not configured");
    return NextResponse.json({ error: "not configured" }, { status: 500 });
  }

  const res = await fetch(webhookUrl, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ nombre, negocio, whatsapp, objetivo }),
  });

  if (!res.ok) {
    return NextResponse.json({ error: "upstream error" }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
