import { NextResponse } from "next/server";
export async function POST(req: Request) {
 try {
  const body = await req.json();
  if (body.website) return NextResponse.json({ ok: true });
  const name = String(body.name || "").trim();
  const email = String(body.email || "").trim();
  const message = String(body.message || "").trim();
  if (!name || !email || !message) return NextResponse.json({ error: "Please complete all required fields." }, { status: 400 });
  if (name.length > 120 || email.length > 254 || message.length > 5000) return NextResponse.json({ error: "One or more fields are too long." }, { status: 400 });
  const key = process.env.RESEND_API_KEY, to = process.env.CONTACT_EMAIL, from = process.env.FROM_EMAIL;
  if (!key || !to || !from) return NextResponse.json({ error: "The contact form is not configured yet. Please try again later." }, { status: 503 });
  const content = [`Name: ${name}`, `Email: ${email}`, `Company: ${String(body.company || "").slice(0,160)}`, `Interest: ${String(body.interest || "").slice(0,100)}`, "", "Message:", message].join("\\n");
  const response = await fetch("https://api.resend.com/emails", { method:"POST", headers:{Authorization:`Bearer ${key}`,"Content-Type":"application/json"}, body:JSON.stringify({from,to:[to],reply_to:email,subject:`New Option Lead inquiry from ${name}`,text:content}) });
  if (!response.ok) return NextResponse.json({ error: "We couldn't send your message right now. Please try again later." }, { status: 502 });
  return NextResponse.json({ ok: true });
 } catch { return NextResponse.json({ error: "Invalid request. Please try again." }, { status: 400 }); }
}