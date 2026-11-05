"use client";

import { useState } from "react";
import { BETA_ROLES, SEQUINS_BETA, type BetaRole } from "@/data/sequinsBeta";

type Status = "idle" | "sending" | "success" | "error";
type Device = "iOS" | "Android";

const inputClass = (hasError: boolean) =>
  `w-full rounded-xl border ${hasError ? "border-red-400" : "border-white/15"} bg-white/5 px-4 py-3 text-white placeholder:text-white/30 outline-none focus:ring-2 focus:ring-[#00B3A4]/40 transition text-sm`;

const labelClass = "text-xs font-semibold uppercase tracking-widest text-white/40";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function FieldError({ msg }: { msg: string }) {
  return <p className="text-red-400 text-xs mt-1">{msg}</p>;
}

function Step({ n, children }: { n: number; children: React.ReactNode }) {
  return (
    <li className="flex items-start gap-3 text-left">
      <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#00B3A4]/15 text-[#00B3A4] text-xs font-bold">
        {n}
      </span>
      <span className="text-white/70 text-sm leading-relaxed">{children}</span>
    </li>
  );
}

function Success({ firstName, device, role }: { firstName: string; device: Device; role: BetaRole | "" }) {
  const storeUrl = device === "iOS" ? SEQUINS_BETA.appStoreUrl : SEQUINS_BETA.playStoreUrl;
  const storeName = device === "iOS" ? "App Store" : "Google Play";
  const perk =
    role === "Talent"
      ? `Make your performer profile with a real photo by ${SEQUINS_BETA.foundingDeadline} and you're featured at the top of the app through December 31.`
      : role === "Host"
      ? `Post a real upcoming show by ${SEQUINS_BETA.foundingDeadline} and you get the host plan free for a full year.`
      : "Find a show this week, follow the queens you love and tip them right from your seat.";
  return (
    <div className="rounded-2xl border border-[#00B3A4]/30 bg-[#00B3A4]/5 p-8 sm:p-10 text-center max-w-md mx-auto">
      <div className="text-4xl mb-4">✦</div>
      <h3 className="text-white font-bold text-2xl mb-2">
        You&apos;re in{firstName ? `, ${firstName}` : ""}!
      </h3>
      <p className="text-white/50 text-sm leading-relaxed mb-6">
        Sequins is live. Get it free on {storeName}.
      </p>
      <ol className="grid gap-3 mb-7">
        <Step n={1}>Tap the button below and install Sequins.</Step>
        <Step n={2}>Sign up with this same email and pick your role.</Step>
        <Step n={3}>{perk}</Step>
      </ol>
      <a
        href={storeUrl}
        className="inline-block w-full py-3.5 rounded-full bg-[#00B3A4] text-black font-bold text-sm hover:opacity-90 transition"
      >
        Get Sequins on {storeName} →
      </a>
      <p className="mt-5 text-white/40 text-xs leading-relaxed">
        We also emailed you the link. Questions? Just reply to that email.
      </p>
    </div>
  );
}

export default function BetaSignupForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [location, setLocation] = useState("");
  const [device, setDevice] = useState<Device | "">("");
  const [role, setRole] = useState<BetaRole | "">("");
  const [agreed, setAgreed] = useState(false);
  const [status, setStatus] = useState<Status>("idle");
  const [touched, setTouched] = useState(false);
  const [done, setDone] = useState<{ device: Device; firstName: string; role: BetaRole | "" } | null>(null);

  const errors = {
    name: name.trim().length < 2 ? "Please enter your name." : "",
    email: !EMAIL_RE.test(email.trim()) ? "Please enter a valid email address." : "",
    location: location.trim().length < 2 ? "Please enter your city." : "",
    device: device === "" ? "Please pick your phone type." : "",
    role: role === "" ? "Please pick one." : "",
    agreed: !agreed ? "Please agree to the Terms and Privacy Policy." : "",
  };

  const isValid = Object.values(errors).every((e) => e === "");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setTouched(true);
    if (!isValid || device === "") return;
    setStatus("sending");

    try {
      const res = await fetch("/api/beta-signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          location: location.trim(),
          device,
          role,
          agreedToTerms: agreed,
        }),
      });

      if (res.ok) {
        setDone({ device, firstName: name.trim().split(/\s+/)[0] ?? "", role });
        setStatus("success");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  if (status === "success" && done) {
    return <Success firstName={done.firstName} device={done.device} role={done.role} />;
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-4 w-full max-w-md mx-auto text-left" noValidate>
      {/* Name */}
      <div className="grid gap-1.5">
        <label className={labelClass} htmlFor="beta-name">
          Name <span className="text-[#00B3A4]">*</span>
        </label>
        <input
          id="beta-name"
          type="text"
          autoComplete="name"
          className={inputClass(touched && !!errors.name)}
          placeholder="Your name or stage name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        {touched && errors.name && <FieldError msg={errors.name} />}
      </div>

      {/* Email */}
      <div className="grid gap-1.5">
        <label className={labelClass} htmlFor="beta-email">
          Email <span className="text-[#00B3A4]">*</span>
        </label>
        <input
          id="beta-email"
          type="email"
          autoComplete="email"
          inputMode="email"
          className={inputClass(touched && !!errors.email)}
          placeholder="you@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        {touched && errors.email && <FieldError msg={errors.email} />}
      </div>

      {/* Location */}
      <div className="grid gap-1.5">
        <label className={labelClass} htmlFor="beta-location">
          City <span className="text-[#00B3A4]">*</span>
        </label>
        <input
          id="beta-location"
          type="text"
          autoComplete="address-level2"
          className={inputClass(touched && !!errors.location)}
          placeholder="Portland, OR"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
        />
        {touched && errors.location && <FieldError msg={errors.location} />}
      </div>

      {/* Role */}
      <div className="grid gap-2">
        <p className={labelClass}>
          I&apos;m mostly a… <span className="text-[#00B3A4]">*</span>
        </p>
        <div className="grid grid-cols-2 gap-3">
          {BETA_ROLES.map((r) => (
            <button
              key={r}
              type="button"
              aria-pressed={role === r}
              onClick={() => setRole(r)}
              className={`py-3 rounded-xl border text-sm font-semibold transition ${
                role === r
                  ? "border-[#00B3A4] bg-[#00B3A4]/15 text-[#00B3A4]"
                  : touched && errors.role
                  ? "border-red-400 bg-white/5 text-white/50"
                  : "border-white/15 bg-white/5 text-white/50 hover:border-white/30 hover:text-white/80"
              }`}
            >
              {r === "Fan" ? "🎟️  Fan" : r === "Talent" ? "💃  Performer / crew" : r === "Host" ? "🎪  Host / venue" : "✨  Just curious"}
            </button>
          ))}
        </div>
        {touched && errors.role && <FieldError msg={errors.role} />}
      </div>

      {/* Device */}
      <div className="grid gap-2">
        <p className={labelClass}>
          Phone <span className="text-[#00B3A4]">*</span>
        </p>
        <div className="grid grid-cols-2 gap-3">
          {(["iOS", "Android"] as const).map((d) => (
            <button
              key={d}
              type="button"
              aria-pressed={device === d}
              onClick={() => setDevice(d)}
              className={`py-3 rounded-xl border text-sm font-semibold transition ${
                device === d
                  ? "border-[#00B3A4] bg-[#00B3A4]/15 text-[#00B3A4]"
                  : touched && errors.device
                  ? "border-red-400 bg-white/5 text-white/50"
                  : "border-white/15 bg-white/5 text-white/50 hover:border-white/30 hover:text-white/80"
              }`}
            >
              {d === "iOS" ? "🍎  iPhone" : "🤖  Android"}
            </button>
          ))}
        </div>
        {touched && errors.device && <FieldError msg={errors.device} />}
      </div>

      {/* Terms */}
      <label className="flex items-start gap-3 cursor-pointer mt-1">
        <input
          type="checkbox"
          checked={agreed}
          onChange={(e) => setAgreed(e.target.checked)}
          className="mt-0.5 h-4 w-4 shrink-0 accent-[#00B3A4]"
        />
        <span className={`text-sm leading-relaxed ${touched && errors.agreed ? "text-red-400" : "text-white/60"}`}>
          I agree to the{" "}
          <a href="/terms" target="_blank" rel="noopener noreferrer" className="text-[#00B3A4] underline underline-offset-2">
            Terms
          </a>{" "}
          and{" "}
          <a href="/privacy" target="_blank" rel="noopener noreferrer" className="text-[#00B3A4] underline underline-offset-2">
            Privacy Policy
          </a>
          , and to emails from Sequins about my founding spot.
        </span>
      </label>

      {/* API Error */}
      {status === "error" && (
        <p className="text-red-400 text-sm text-center">
          Something went wrong. Email us directly at{" "}
          <a href={`mailto:${SEQUINS_BETA.contactEmail}`} className="underline">
            {SEQUINS_BETA.contactEmail}
          </a>
        </p>
      )}

      {/* Submit */}
      <button
        type="submit"
        disabled={status === "sending"}
        className="mt-2 w-full py-3.5 rounded-full bg-[#00B3A4] text-black font-bold text-sm hover:opacity-90 transition disabled:opacity-40 disabled:cursor-not-allowed"
      >
        {status === "sending" ? "Claiming your spot…" : "Claim my founding profile →"}
      </button>
    </form>
  );
}
