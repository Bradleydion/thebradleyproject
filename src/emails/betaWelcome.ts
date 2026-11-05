// src/emails/betaWelcome.ts
// Welcome email sent right after someone claims a founding spot on /sequins.
// Links straight to the App Store or Google Play based on the phone they picked.
// Styled to match /sequins: near-black base, teal accent, Inter, ✦ motif.
// Email clients ignore most CSS, so everything is inline + table-based.
// Images must be absolute https URLs (Gmail strips base64) and use www —
// the bare apex domain's cert is not valid.

import { SEQUINS_BETA, SITE } from "@/data/sequinsBeta";

const PAGE = `${SITE}/sequins`;

const C = {
  bg: "#0A0B0E",
  surface: "#16171A", // ≈ white/5 over bg
  border: "#26272A", // ≈ white/10 over bg
  ink: "#FFFFFF",
  body: "#A0A1A3", // ≈ white/60
  muted: "#7E7F82", // ≈ white/45
  teal: "#00B3A4",
  fan: "#00B3A4",
  talent: "#FB923C",
  host: "#A78BFA",
};

const FONT = "Inter, -apple-system, 'Segoe UI', Helvetica, Arial, sans-serif";

export function escapeHtml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function firstName(name: string): string {
  return name.trim().split(/\s+/)[0] ?? "";
}

function eyebrow(text: string, color = C.teal) {
  return `<div style="font-family:${FONT};font-size:12px;font-weight:600;letter-spacing:2px;text-transform:uppercase;color:${color};padding-bottom:10px;">${text}</div>`;
}

function card(inner: string) {
  return `
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:${C.surface};border:1px solid ${C.border};border-radius:16px;">
    <tr><td style="padding:26px 26px;">${inner}</td></tr>
  </table>`;
}

function role(label: string, color: string, tagline: string, text: string) {
  return `
  <tr><td style="padding:0 0 14px 0;">
    ${card(`
      ${eyebrow(label, color)}
      <div style="font-family:${FONT};font-size:17px;line-height:24px;font-weight:600;color:${C.ink};padding-bottom:8px;">${tagline}</div>
      <p style="margin:0;font-family:${FONT};font-size:14px;line-height:22px;color:${C.body};">${text}</p>
    `)}
  </td></tr>`;
}

function button(href: string, label: string) {
  return `
      <table role="presentation" align="center" cellpadding="0" cellspacing="0" border="0">
        <tr><td align="center" style="background-color:${C.teal};border-radius:999px;">
          <a href="${href}" style="display:inline-block;padding:14px 28px;font-family:${FONT};font-size:15px;font-weight:700;color:#000000;text-decoration:none;">${label}</a>
        </td></tr>
      </table>`;
}

function stepRow(n: number, html: string) {
  return `
      <tr>
        <td valign="top" style="padding:0 12px 12px 0;width:26px;">
          <div style="width:24px;height:24px;line-height:24px;border-radius:12px;background-color:#0B2422;color:${C.teal};font-family:${FONT};font-size:12px;font-weight:700;text-align:center;">${n}</div>
        </td>
        <td valign="top" style="padding:2px 0 12px 0;font-family:${FONT};font-size:15px;line-height:22px;color:${C.body};">${html}</td>
      </tr>`;
}

function bullet(html: string) {
  return `<tr><td valign="top" style="padding:0 10px 10px 0;color:${C.teal};font-family:${FONT};font-size:12px;">✦</td><td style="padding:0 0 10px 0;font-family:${FONT};font-size:14px;line-height:22px;color:${C.body};">${html}</td></tr>`;
}

const link = (href: string, text: string) =>
  `<a href="${href}" style="color:${C.teal};text-decoration:underline;">${text}</a>`;

export type BetaDevice = "iOS" | "Android";

export function betaWelcomeEmail(name: string, device: BetaDevice | string = "iOS") {
  const isAndroid = device === "Android";
  const first = escapeHtml(firstName(name));
  const greeting = first ? `You&rsquo;re in, ${first}.` : "You&rsquo;re in.";

  const storeUrl = isAndroid ? SEQUINS_BETA.playStoreUrl : SEQUINS_BETA.appStoreUrl;
  const storeName = isAndroid ? "Google Play" : "the App Store";

  const subject = "You're in ✦ Sequins is live. Here's your link";

  const preheader = `Sequins is free on ${storeName}. Claim your founding spot by ${SEQUINS_BETA.foundingDeadline}.`;

  const intro = "Thanks for joining Sequins. We&rsquo;re live on the App Store and Google Play, free in the US and Canada. Install it, sign up with this email, and you&rsquo;re set.";

  const getTheApp = card(`
      ${eyebrow("Get the app")}
      <div style="font-family:${FONT};font-size:20px;line-height:27px;font-weight:700;color:${C.ink};padding-bottom:16px;">Install Sequins</div>
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
        ${stepRow(1, `Tap the button below to get Sequins on ${storeName}.`)}
        ${stepRow(2, "Open Sequins, sign up with this email, and pick your role: Fan, Talent or Host.")}
        ${stepRow(3, "Find a show this week, follow your favorite performers, and tip from your seat.")}
      </table>
      <div style="padding-top:8px;">${button(storeUrl, `Get Sequins on ${storeName}`)}</div>
      <p style="margin:12px 0 0 0;text-align:center;font-family:${FONT};font-size:13px;color:${C.muted};">
        On the other kind of phone? ${link(isAndroid ? SEQUINS_BETA.appStoreUrl : SEQUINS_BETA.playStoreUrl, isAndroid ? "App Store" : "Google Play")}
      </p>`);

  const beforeYouStart = card(`
      ${eyebrow("Your founding spot")}
      <div style="font-family:${FONT};font-size:20px;line-height:27px;font-weight:700;color:${C.ink};padding-bottom:14px;">Claim it by ${SEQUINS_BETA.foundingDeadline}</div>
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
        ${bullet(`<strong style="color:#fff;">Performers:</strong> make your profile with a real photo by ${SEQUINS_BETA.foundingDeadline} and you&rsquo;re featured at the top of the app through December 31, free.`)}
        ${bullet(`<strong style="color:#fff;">Hosts:</strong> post a real upcoming show by ${SEQUINS_BETA.foundingDeadline} and get the host plan free for a full year. Then go to Profile &rarr; Payout Setup (about 5 minutes) so tickets can go on sale.`)}
        ${bullet("<strong style=\"color:#fff;\">Real money:</strong> tickets, tips and payouts are live. Hosts keep 100% of the ticket price, and performers keep 100% of every tip.")}
        ${bullet("Founding spots are first 25 only.")}
        ${bullet("Found something broken? Tell us through the " + link(SEQUINS_BETA.feedbackFormUrl, "feedback form") + ", or just reply to this email.")}
      </table>`);

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="dark">
<meta name="supported-color-schemes" content="dark">
<title>You're in. Sequins is live</title>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&display=swap" rel="stylesheet">
<style>
  body{margin:0;padding:0;width:100%!important;background-color:${C.bg};}
  img{border:0;outline:none;text-decoration:none;}
  @media only screen and (max-width:620px){
    .wrap{width:100%!important;}
    .pad{padding-left:22px!important;padding-right:22px!important;}
    .hero{font-size:32px!important;line-height:38px!important;}
  }
</style>
</head>
<body style="margin:0;padding:0;background-color:${C.bg};">
<div style="display:none;font-size:1px;line-height:1px;max-height:0;max-width:0;opacity:0;overflow:hidden;color:${C.bg};">
${preheader}
</div>

<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:${C.bg};">
<tr><td align="center" style="padding:28px 10px 40px 10px;">
<table role="presentation" class="wrap" width="600" cellpadding="0" cellspacing="0" border="0" style="width:600px;max-width:600px;">

  <!-- logo -->
  <tr><td align="center" style="padding:24px 0 8px 0;">
    <img src="${SITE}/email/sequins-logo.png" width="220" height="80" alt="Sequins" style="display:block;width:220px;height:auto;">
  </td></tr>

  <!-- badge -->
  <tr><td align="center" style="padding:22px 0 0 0;">
    <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="border:1px solid #0E4B46;background-color:#0B2422;border-radius:999px;">
      <tr><td style="padding:7px 16px;font-family:${FONT};font-size:13px;font-weight:600;color:${C.teal};">✦ &nbsp;Sequins is live</td></tr>
    </table>
  </td></tr>

  <!-- hero -->
  <tr><td align="center" class="pad" style="padding:22px 40px 0 40px;">
    <div class="hero" style="font-family:${FONT};font-size:40px;line-height:46px;font-weight:700;letter-spacing:-0.5px;color:${C.ink};">${greeting}</div>
  </td></tr>
  <tr><td align="center" class="pad" style="padding:18px 50px 0 50px;">
    <p style="margin:0;font-family:${FONT};font-size:16px;line-height:26px;color:${C.body};">${intro}</p>
  </td></tr>

  <!-- get the app -->
  <tr><td class="pad" style="padding:36px 40px 0 40px;">${getTheApp}</td></tr>

  <!-- before you start -->
  <tr><td class="pad" style="padding:14px 40px 0 40px;">${beforeYouStart}</td></tr>

  <!-- ask: attribution -->
  <tr><td class="pad" style="padding:14px 40px 0 40px;">
    ${card(`
      ${eyebrow("One quick favor")}
      <div style="font-family:${FONT};font-size:20px;line-height:27px;font-weight:700;color:${C.ink};padding-bottom:10px;">How did you hear about us?</div>
      <p style="margin:0;font-family:${FONT};font-size:15px;line-height:24px;color:${C.body};">
        Just hit reply and tell us &mdash; a performer, a venue, a friend, a QR code at a show. One line is plenty. It tells us which rooms Sequins is traveling through, and where to show up next.
      </p>
    `)}
  </td></tr>

  <!-- ask: referral -->
  <tr><td class="pad" style="padding:14px 40px 0 40px;">
    ${card(`
      ${eyebrow("Share away")}
      <div style="font-family:${FONT};font-size:20px;line-height:27px;font-weight:700;color:${C.ink};padding-bottom:10px;">Get your friends in on this</div>
      <p style="margin:0 0 22px 0;font-family:${FONT};font-size:15px;line-height:24px;color:${C.body};">
        Post about it, share screenshots, tag ${SEQUINS_BETA.instagram}. The scene only shows up in the app if the scene is in the app. Know a queen who needs bookings, a bar that runs a weekly, or a friend who always asks what&rsquo;s on tonight? This code takes them straight to the app. One ask: send bugs to us through the form instead of posting them, so we can fix them fast.
      </p>
      <table role="presentation" align="center" cellpadding="0" cellspacing="0" border="0">
        <tr><td align="center" style="background-color:#FFFFFF;border-radius:14px;padding:12px;">
          <img src="${SITE}/email/sequins-qr.png" width="176" height="176" alt="QR code: get Sequins" style="display:block;width:176px;height:176px;">
        </td></tr>
      </table>
      <div style="padding-top:22px;">${button(PAGE, "Or share the link")}</div>
      <p style="margin:12px 0 0 0;text-align:center;font-family:${FONT};font-size:13px;color:${C.muted};">www.thebradleyproject.com/sequins</p>
    `)}
  </td></tr>

  <!-- divider -->
  <tr><td style="padding:48px 60px 0 60px;"><div style="height:1px;line-height:1px;background-color:${C.border};">&nbsp;</div></td></tr>

  <!-- what you're getting into -->
  <tr><td align="center" class="pad" style="padding:44px 40px 0 40px;">
    ${eyebrow("What you&rsquo;re getting yourself into")}
    <div style="font-family:${FONT};font-size:28px;line-height:34px;font-weight:700;color:${C.ink};">One app. Three roles.</div>
    <div style="font-family:${FONT};font-size:28px;line-height:34px;font-weight:400;color:${C.muted};">Everything clicks together.</div>
    <p style="margin:18px 0 0 0;font-family:${FONT};font-size:15px;line-height:24px;color:${C.body};">
      Drag runs on group chats, stories and word of mouth. It mostly works &mdash; until a show gets missed, a booking falls through, or someone gets paid three weeks late. Sequins puts the whole night in one place.
    </p>
  </td></tr>

  <tr><td class="pad" style="padding:28px 40px 0 40px;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
      ${role("🎟️ &nbsp;Fan", C.fan, "Your front row seat to the drag scene.",
        "Find shows in your city, get tickets and keep them on your phone, follow the performers you love, and tip from your seat instead of hunting for a five.")}
      ${role("💃 &nbsp;Talent", C.talent, "Get discovered. Get booked. Get paid.",
        "A real profile instead of a link in bio. Gig invites come with pay agreed upfront, you can take commissions for costumes and wigs, and money goes straight to your own account. We never take a cut of a tip.")}
      ${role("🎪 &nbsp;Host", C.host, "Run the whole show from your phone.",
        "Post the night with ticketing built in, staff it with DJs and door crew, check people in with a QR scan, and pay your cast from the same screen.")}
    </table>
  </td></tr>

  <!-- beta honesty -->
  <tr><td class="pad" style="padding:20px 40px 0 40px;">
    ${eyebrow("Why join now")}
    <p style="margin:0;font-family:${FONT};font-size:15px;line-height:24px;color:${C.body};">
      You get set up while the scene is still moving in, and a lot of what we build next will come straight from what founding members tell us. If something feels off, tell us &mdash; that&rsquo;s the whole point.
    </p>
  </td></tr>

  <!-- values + sign-off -->
  <tr><td align="center" class="pad" style="padding:44px 40px 0 40px;">
    <p style="margin:0;font-family:${FONT};font-size:15px;line-height:24px;color:${C.body};">
      Sequins is queer-led and rooted in Portland&rsquo;s drag scene &mdash; an explicitly LGBTQ+-affirming space, with zero tolerance for hate.
    </p>
    <p style="margin:26px 0 0 0;font-family:${FONT};font-size:16px;line-height:24px;color:${C.ink};font-weight:600;">Thank you for joining,<br>Bradley</p>
    <p style="margin:4px 0 0 0;font-family:${FONT};font-size:13px;color:${C.muted};">Founder, Sequins</p>
  </td></tr>

  <!-- footer -->
  <tr><td align="center" class="pad" style="padding:44px 40px 0 40px;">
    <p style="margin:0;font-family:${FONT};font-size:12px;line-height:20px;color:${C.muted};">
      A <a href="${SITE}" style="color:${C.muted};text-decoration:underline;">Bradley Project</a> production &mdash; PDX ✦<br>
      You&rsquo;re getting this because you signed up for Sequins at thebradleyproject.com.<br>
      Not you, or want out? Reply &ldquo;remove&rdquo; and we&rsquo;ll take you off.<br>
      <a href="${SITE}/privacy" style="color:${C.muted};">Privacy</a> &nbsp;&middot;&nbsp; <a href="${SITE}/terms" style="color:${C.muted};">Terms</a>
    </p>
  </td></tr>

</table>
</td></tr>
</table>
</body>
</html>`;

  const fn = firstName(name);
  const text = `${fn ? `You're in, ${fn}.` : "You're in."}

Thanks for joining Sequins. We're live on the App Store and Google Play, free in the US and Canada.

GET THE APP
- iPhone: ${SEQUINS_BETA.appStoreUrl}
- Android: ${SEQUINS_BETA.playStoreUrl}
Sign up with this email and pick your role: Fan, Talent or Host.

YOUR FOUNDING SPOT (by ${SEQUINS_BETA.foundingDeadline}, first 25)
- Performers: make your profile with a real photo and you're featured at the top of the app through December 31, free.
- Hosts: post a real upcoming show and get the host plan free for a full year. Then go to Profile > Payout Setup so tickets can go on sale.
- Tickets, tips and payouts are live. Hosts keep 100% of the ticket price; performers keep 100% of every tip.
- Found something broken? Feedback form: ${SEQUINS_BETA.feedbackFormUrl}

ONE QUICK FAVOR: How did you hear about us? Just hit reply and tell us. One line is plenty.

SHARE AWAY
Post about it, share screenshots, tag ${SEQUINS_BETA.instagram}. Send friends here: ${PAGE}

Thank you for joining,
Bradley
Founder, Sequins

A Bradley Project production — PDX
Want out? Reply "remove".
Privacy: ${SITE}/privacy  ·  Terms: ${SITE}/terms
`;

  return { subject, html, text };
}
