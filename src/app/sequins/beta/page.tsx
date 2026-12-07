// src/app/sequins/beta/page.tsx
// Sequins getting-started guide (formerly the beta tester guide, kept at this
// URL so old links still work): getting the app, what to try as a Fan, Talent
// or Host, where to send feedback, and the fine print (#terms).

import type { Metadata } from "next";
import Link from "next/link";
import { SEQUINS_BETA } from "@/data/sequinsBeta";

export const metadata: Metadata = {
  title: "Getting Started with Sequins",
  description:
    "Get Sequins free on iPhone and Android, then get set up as a Fan, Talent or Host.",
};

const TEAL = "#00B3A4";

function Section({ id, eyebrow, title, children }: { id?: string; eyebrow: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="scroll-mt-24 rounded-2xl border border-white/10 bg-white/5 p-6 sm:p-8">
      <p className="text-xs font-semibold uppercase tracking-widest mb-2" style={{ color: TEAL }}>
        {eyebrow}
      </p>
      <h2 className="text-white font-bold text-2xl mb-5 leading-snug">{title}</h2>
      <div className="text-white/60 text-[15px] leading-relaxed space-y-4">{children}</div>
    </section>
  );
}

function Track({ emoji, name, color, steps }: { emoji: string; name: string; color: string; steps: React.ReactNode[] }) {
  return (
    <div className="rounded-xl border border-white/10 bg-black/20 p-5">
      <p className="font-semibold mb-3" style={{ color }}>
        {emoji} {name}
      </p>
      <ol className="list-decimal pl-5 space-y-1.5 text-white/60 text-sm leading-relaxed">
        {steps.map((s, i) => (
          <li key={i}>{s}</li>
        ))}
      </ol>
    </div>
  );
}

const A = ({ href, children }: { href: string; children: React.ReactNode }) => (
  <a href={href} className="underline underline-offset-2 hover:opacity-80" style={{ color: TEAL }}>
    {children}
  </a>
);

export default function SequinsGuidePage() {
  return (
    <div className="bg-[#0A0B0E] text-white">
      <div className="mx-auto max-w-3xl px-6 py-16 sm:py-24">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#00B3A4]/30 bg-[#00B3A4]/10 px-4 py-1.5 text-[#00B3A4] text-sm font-medium">
            <span>✦</span>
            <span>Getting started</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight leading-tight">
            Welcome to Sequins.
            <br />
            <span className="text-white/50 font-normal">Here&apos;s how to get set up.</span>
          </h1>
          <p className="mt-5 text-white/55 text-lg leading-relaxed max-w-xl mx-auto">
            Sequins is live and free on iPhone and Android in the US and Canada. Everything you need to get going is on this page.
          </p>
        </div>

        <div className="grid gap-5">
          {/* Get the app */}
          <Section eyebrow="Step 1" title="Get the app">
            <p>
              <strong className="text-white">iPhone:</strong>{" "}<A href={SEQUINS_BETA.appStoreUrl}>Download Sequins on the App Store</A>.
            </p>
            <p>
              <strong className="text-white">Android:</strong>{" "}<A href={SEQUINS_BETA.playStoreUrl}>Get Sequins on Google Play</A>.
            </p>
            <p>
              Open the app, sign up with your email, and pick your role. You can switch roles anytime in your Profile.
              If you tested the beta, update to the store version and sign in with the same email. Your account carries over.
            </p>
          </Section>

          {/* Good to know */}
          <Section eyebrow="Good to know" title="A few things before you start">
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong className="text-white">Payments are real.</strong>{" "}Tickets, tips, staff pay and payouts all use live payments.
                Performers keep 100% of every tip.
              </li>
              <li>
                <strong className="text-white">Starting cities:</strong>{" "}Portland, Seattle and San Francisco, with more on the way.
              </li>
              <li>
                <strong className="text-white">Some shows are listed from venues&apos; public calendars</strong>{" "}until the venue or host claims them.
                Check with the venue for the latest details. Run one of those shows? Tap &ldquo;Claim this show&rdquo; on the listing.
              </li>
              <li>
                <strong className="text-white">Founding spots are open until all {SEQUINS_BETA.foundingSpots} are filled.</strong>{" "}Founding performers are featured at the top of the app and founding hosts get our host plan free, both through {SEQUINS_BETA.foundingPerksUntil}.
              </li>
            </ul>
          </Section>

          {/* Tracks */}
          <Section eyebrow="Step 2" title="Get set up for your role">
            <div className="grid gap-4">
              <Track
                emoji="🎟️"
                name="Fan: finding shows and going to them"
                color="#00B3A4"
                steps={[
                  "Browse Discover: scroll, search, and filter by city and date.",
                  "Follow the performers you love so their shows show up for you.",
                  "Get a ticket. It lives in your Tickets tab with a QR code for the door.",
                  "Send a tip to a performer right from their profile.",
                ]}
              />
              <Track
                emoji="💃"
                name="Talent: performers, DJs, MCs and crew"
                color="#FB923C"
                steps={[
                  "Create your performer profile with a real photo and a short bio.",
                  "Go to Profile → Payout Setup (about 5 minutes) so you can get paid for tips and gigs.",
                  "Check your Bookings tab. When a host adds you to a lineup, it shows up here.",
                  "Post a listing or commission offer in the Marketplace.",
                ]}
              />
              <Track
                emoji="🎪"
                name="Host: posting and running events"
                color="#A78BFA"
                steps={[
                  "Go to Profile → Payout Setup first, so tickets can go on sale.",
                  "Post your show in Organize: artwork, date and time, ticket price and refund policy.",
                  "Set up a weekly or monthly show to repeat on its own.",
                  "Build a lineup: invite talent as Performer, MC or DJ, and pay them from the app.",
                  "Check people in at the door by scanning their ticket QR code.",
                ]}
              />
            </div>
          </Section>

          {/* Feedback */}
          <Section eyebrow="Step 3" title="Found something? Tell us">
            <p>
              Use the <A href={SEQUINS_BETA.feedbackFormUrl}>feedback form</A>: one problem or idea per submission, about 2 minutes each.
            </p>
            <p>
              Got a screenshot or screen recording? Email it to{" "}
              <A href={`mailto:${SEQUINS_BETA.contactEmail}`}>{SEQUINS_BETA.contactEmail}</A>{" "}with your name in the subject.
              We reply to every report.
            </p>
            <a
              href={SEQUINS_BETA.feedbackFormUrl}
              className="inline-block mt-2 px-6 py-3 rounded-full bg-[#00B3A4] text-black font-bold text-sm hover:opacity-90 transition"
            >
              Send feedback →
            </a>
          </Section>

          {/* Share */}
          <Section eyebrow="Share away" title="Tell your people 💜">
            <p>
              Post about it, share screenshots, tag {SEQUINS_BETA.instagram}, and send friends to{" "}
              <A href="/sequins">thebradleyproject.com/sequins</A>. The scene only shows up in the app if the scene is in the app.
            </p>
            <p>One ask: send bugs to us through the form instead of posting them, so we can fix them fast.</p>
          </Section>

          {/* Fine print */}
          <Section id="terms" eyebrow="The fine print" title="Terms and privacy">
            <p>
              Using Sequins means you agree to our <A href="/terms">Terms of Service</A>. Our{" "}
              <A href="/privacy">Privacy Policy</A>{" "}explains what we collect and why, including crash reports that help us fix problems.
            </p>
            <p>
              You can delete your account anytime in Profile → Delete Account. Questions?{" "}
              <A href={`mailto:${SEQUINS_BETA.contactEmail}`}>{SEQUINS_BETA.contactEmail}</A>
            </p>
          </Section>
        </div>

        <p className="mt-12 text-center text-white/30 text-sm">
          A{" "}
          <Link href="/" className="underline underline-offset-2 hover:text-white/60 transition">
            Bradley Project
          </Link>{" "}
          production — PDX ✦
        </p>
      </div>
    </div>
  );
}
