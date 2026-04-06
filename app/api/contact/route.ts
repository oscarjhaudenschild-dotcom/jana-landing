import { Resend } from "resend";
import { NextRequest, NextResponse } from "next/server";

const resend = new Resend(process.env.RESEND_API_KEY);
const TO = process.env.CONTACT_EMAIL ?? "hello@jana.ch";

export async function POST(req: NextRequest) {
  try {
    const { name, praxis, email, phone, message, lang } = await req.json();

    if (!name || !praxis || !email) {
      return NextResponse.json({ error: "Missing fields" }, { status: 400 });
    }

    await resend.emails.send({
      from: "Jana Website <onboarding@resend.dev>",
      to: TO,
      replyTo: email,
      subject: `Demo-Anfrage: ${praxis} (${name})`,
      html: `
        <h2>Neue Demo-Anfrage</h2>
        <table cellpadding="8" style="border-collapse:collapse;width:100%;max-width:500px">
          <tr><td><strong>Name</strong></td><td>${name}</td></tr>
          <tr><td><strong>Praxis</strong></td><td>${praxis}</td></tr>
          <tr><td><strong>E-Mail</strong></td><td><a href="mailto:${email}">${email}</a></td></tr>
          <tr><td><strong>Telefon</strong></td><td>${phone || "—"}</td></tr>
          <tr><td><strong>Sprache</strong></td><td>${lang}</td></tr>
          ${message ? `<tr><td><strong>Nachricht</strong></td><td>${message}</td></tr>` : ""}
        </table>
      `,
    });

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("contact route error:", err);
    return NextResponse.json({ error: "Send failed" }, { status: 500 });
  }
}
