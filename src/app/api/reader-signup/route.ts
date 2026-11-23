// src/app/api/reader-signup/route.ts
// "Tell me when it's out" sign-ups from the Books page. Emails Bradley the
// address so he can BCC everyone on release day.
import { NextRequest, NextResponse } from "next/server";
import { escapeHtml } from "@/emails/betaWelcome";

const TO_EMAIL = "bradleydion@thebradleyproject.com";
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(req: NextRequest) {
  try {
    const { email, book, website } = await req.json();
    if (website) return NextResponse.json({ ok: true }); // bot
    if (typeof email !== "string" || !EMAIL_RE.test(email) || email.length > 200) {
      return NextResponse.json({ error: "Invalid email." }, { status: 400 });
    }
    const title = typeof book === "string" ? book.slice(0, 120) : "Next book";

    const user = process.env.GMAIL_USER;
    const pass = process.env.GMAIL_APP_PASSWORD;
    if (!user || !pass) {
      console.error("Gmail credentials not set");
      return NextResponse.json({ error: "Email service not configured." }, { status: 500 });
    }

    const nodemailer = await import("nodemailer");
    const transporter = nodemailer.createTransport({ service: "gmail", auth: { user, pass } });
    await transporter.sendMail({
      from: `"The Bradley Project" <${user}>`,
      to: TO_EMAIL,
      replyTo: email,
      subject: `[Readers] Notify me: ${title}`,
      html: `<div style="font-family:sans-serif;color:#1a1a2e;">
        <p><strong>${escapeHtml(email)}</strong> wants an email when <em>${escapeHtml(title)}</em> comes out.</p>
        <p style="color:#888;font-size:13px;">Tip: label these in Gmail as "Readers" so you can BCC everyone on release day.</p>
      </div>`,
    });

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Reader signup error:", err instanceof Error ? err.message : err);
    return NextResponse.json({ error: "Server error." }, { status: 500 });
  }
}
