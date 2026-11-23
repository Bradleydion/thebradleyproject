import { SEQUINS_BETA } from "@/data/sequinsBeta";
import { comingNext, published } from "@/data/books";

export default function Hero() {
  const covers = published.slice(0, 4);
  return (
    <div>
      {/* ── Intro ─────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden">
        <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -left-40 w-[600px] h-[600px] rounded-full bg-tbp-violet opacity-[0.06] blur-[120px]" />
          <div className="absolute top-20 right-0 w-[400px] h-[400px] rounded-full bg-tbp-teal opacity-[0.05] blur-[100px]" />
        </div>

        <div className="relative mx-auto max-w-6xl px-6 pt-24 pb-16 md:pt-32">
          <p className="mb-6 text-tbp-teal text-xs font-semibold uppercase tracking-widest animate-fadeIn">
            ✦ Queer-led · Portland, OR
          </p>
          <h1
            className="animate-fadeUp text-[clamp(2.75rem,7vw,5.5rem)] font-extrabold leading-[1.0] tracking-tight max-w-4xl"
            style={{ animationDelay: "80ms" }}
          >
            Queer stories,{" "}
            <span className="gradient-text">and the tools</span>
            <br />
            to find each other.
          </h1>
          <p
            className="mt-8 max-w-2xl text-tbp-muted text-lg sm:text-xl leading-relaxed animate-fadeUp"
            style={{ animationDelay: "160ms" }}
          >
            The Bradley Project is home to two things: Sequins, the app for drag shows, and the books of Bradley Dion.
          </p>
        </div>
      </section>

      {/* ── Two pillars ───────────────────────────────────────────────── */}
      <section className="mx-auto max-w-6xl px-6 pb-8 grid gap-6 md:grid-cols-2 animate-fadeUp" style={{ animationDelay: "240ms" }}>
        {/* Sequins */}
        <div
          className="relative rounded-3xl overflow-hidden border border-tbp-border p-8 flex flex-col"
          style={{ background: "linear-gradient(135deg, #07181A 0%, #0A0A0F 70%)" }}
        >
          <div className="flex items-start justify-between gap-6">
            <div>
              <span className="inline-flex items-center gap-2 text-tbp-teal text-[11px] font-bold uppercase tracking-widest mb-4">
                <span className="w-1.5 h-1.5 rounded-full bg-tbp-teal animate-pulse" />
                Live now
              </span>
              <h2 className="text-3xl font-extrabold tracking-tight mb-3">Sequins</h2>
              <p className="text-tbp-muted leading-relaxed max-w-xs">
                Find drag shows, get tickets, and tip performers. Hosts and performers run the whole night from their phones.
              </p>
            </div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/sequins/screen-1.jpg"
              alt="Sequins app"
              className="hidden sm:block w-[110px] h-[220px] object-cover object-top rounded-[1.4rem] border-2 border-white/15 shrink-0"
            />
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={SEQUINS_BETA.appStoreUrl} className="px-5 py-2.5 rounded-full bg-tbp-teal text-tbp-bg font-semibold text-sm hover:opacity-90 transition">
              App Store
            </a>
            <a href={SEQUINS_BETA.playStoreUrl} className="px-5 py-2.5 rounded-full bg-tbp-teal text-tbp-bg font-semibold text-sm hover:opacity-90 transition">
              Google Play
            </a>
            <a href="/sequins" className="px-5 py-2.5 rounded-full border border-tbp-border text-tbp-soft hover:border-tbp-muted transition text-sm">
              Learn more →
            </a>
          </div>
        </div>

        {/* Books */}
        <a
          href="/books"
          className="group relative rounded-3xl overflow-hidden border border-tbp-border hover:border-tbp-violet/40 transition p-8 flex flex-col"
          style={{ background: "linear-gradient(135deg, #130D1A 0%, #0A0A0F 70%)" }}
        >
          <span className="text-tbp-violet text-[11px] font-bold uppercase tracking-widest mb-4">Books</span>
          <h2 className="text-3xl font-extrabold tracking-tight mb-3">{published.length} books out. More on the way.</h2>
          <p className="text-tbp-muted leading-relaxed max-w-sm">
            Poetry, song lyrics and fiction. Coming next: <span className="text-tbp-soft">{comingNext.title}</span>.
          </p>
          <div className="mt-8 flex flex-wrap items-end gap-3">
            {covers.map((b) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={b.title} src={b.img} alt={b.title} className="w-14 sm:w-16 aspect-[2/3] object-cover rounded-md border border-white/10" />
            ))}
            <span className="w-full sm:w-auto sm:ml-auto text-tbp-violet font-semibold text-sm group-hover:translate-x-1 transition">See the books →</span>
          </div>
        </a>
      </section>
    </div>
  );
}
