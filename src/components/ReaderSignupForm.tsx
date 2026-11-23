"use client";

import { useState } from "react";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function ReaderSignupForm({ book }: { book: string }) {
  const [email, setEmail] = useState("");
  const [website, setWebsite] = useState(""); // honeypot
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!EMAIL_RE.test(email.trim())) {
      setStatus("error");
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch("/api/reader-signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim(), book, website }),
      });
      setStatus(res.ok ? "done" : "error");
    } catch {
      setStatus("error");
    }
  }

  if (status === "done") {
    return <p className="text-tbp-teal text-sm font-semibold">✦ You&apos;re on the list. See you on release day.</p>;
  }

  return (
    <form onSubmit={submit} className="grid gap-3" noValidate>
      <input
        type="email"
        inputMode="email"
        autoComplete="email"
        aria-label="Email address"
        placeholder="you@example.com"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="w-full rounded-xl border border-tbp-border bg-tbp-surface px-4 py-3 text-tbp-soft placeholder:text-tbp-muted outline-none focus:ring-2 focus:ring-tbp-teal/40 transition text-sm"
      />
      <input
        type="text"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden
        className="hidden"
        value={website}
        onChange={(e) => setWebsite(e.target.value)}
      />
      <button
        type="submit"
        disabled={status === "sending"}
        className="w-full py-3 rounded-full bg-tbp-teal text-tbp-bg font-semibold text-sm hover:opacity-90 transition disabled:opacity-40"
      >
        {status === "sending" ? "Adding you…" : "Notify me"}
      </button>
      {status === "error" && <p className="text-tbp-rose text-xs">Please check your email address and try again.</p>}
    </form>
  );
}
