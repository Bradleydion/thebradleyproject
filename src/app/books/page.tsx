// src/app/books/page.tsx
import type { Metadata } from "next";
import ReaderSignupForm from "@/components/ReaderSignupForm";
import { comingNext, inProgress, published } from "@/data/books";

export const metadata: Metadata = {
  title: "Books — The Bradley Project",
  description: "Poetry and fiction by Bradley Dion, plus what's coming next.",
};

function SectionHeader({ label, title }: { label: string; title: string }) {
  return (
    <div className="flex items-center gap-4 mb-6">
      <div>
        <span className="text-tbp-teal text-[10px] font-bold uppercase tracking-widest block mb-0.5">{label}</span>
        <span className="text-tbp-soft font-bold text-lg">{title}</span>
      </div>
      <div className="flex-1 h-px bg-tbp-border" />
    </div>
  );
}

function Cover({ title, subtitle, img, href }: { title: string; subtitle?: string; img: string; href: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="group relative block overflow-hidden rounded-2xl border border-tbp-border hover:border-tbp-muted transition-all duration-300 hover:-translate-y-1"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={img} alt={title} className="w-full aspect-[2/3] object-cover group-hover:scale-105 transition-transform duration-500" />
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
      <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <span className="bg-[#FF9900] text-black text-[10px] font-bold px-2 py-0.5 rounded-full">Amazon →</span>
      </div>
      <div className="absolute bottom-0 p-4">
        <p className="text-white font-semibold text-sm leading-snug">{subtitle ?? title}</p>
        {subtitle && <p className="text-white/60 text-[11px] mt-0.5 truncate">{title}</p>}
      </div>
    </a>
  );
}

export default function BooksPage() {

  return (
    <section className="mx-auto max-w-6xl px-6 py-16">
      {/* Header */}
      <div className="mb-14">
        <p className="text-tbp-teal text-xs font-bold uppercase tracking-widest mb-3">Books</p>
        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight mb-4">Stories by Bradley Dion.</h1>
        <p className="text-tbp-muted text-lg max-w-xl">
          Five books out, more on the desk. Poetry, song lyrics, and fiction, published under The Bradley Project.
        </p>
      </div>

      {/* Coming next */}
      <SectionHeader label="Coming next" title="Almost here" />
      <div
        className="relative rounded-3xl overflow-hidden border border-tbp-border mb-16"
        style={{ background: "linear-gradient(135deg, #0D0D1A 0%, #0A0A0F 60%, #130D1A 100%)" }}
      >
        <div className="grid gap-10 md:grid-cols-[1.2fr,1fr] px-8 md:px-12 py-12">
          <div>
            <div className="flex flex-wrap items-center gap-3 mb-5">
              <span className="inline-flex items-center gap-2 rounded-full border border-tbp-violet/40 bg-tbp-violet/10 px-3 py-1 text-tbp-violet text-[11px] font-bold uppercase tracking-widest">
                <span className="w-1.5 h-1.5 rounded-full bg-tbp-violet animate-pulse" />
                {comingNext.status}
              </span>
              <span className="text-tbp-muted text-xs uppercase tracking-widest">{comingNext.genre}</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight mb-4">{comingNext.title}</h2>
            <p className="text-white/60 text-lg leading-relaxed max-w-lg">{comingNext.premise}</p>
          </div>
          <div className="rounded-2xl border border-tbp-border bg-tbp-bg/60 p-6">
            <p className="text-tbp-soft font-bold mb-1">Want to know when it&apos;s out?</p>
            <p className="text-tbp-muted text-sm mb-5">One email on release day. That&apos;s it.</p>
            <ReaderSignupForm book={comingNext.title} />
          </div>
        </div>
      </div>

      {/* Published */}
      <SectionHeader label="Published" title="Fiction, poetry & song lyrics" />
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 mb-16">
        {published.map((b) => (
          <Cover key={b.title} {...b} />
        ))}
      </div>

      {/* In progress */}
      <SectionHeader label="On the desk" title="In progress" />
      <div className="grid gap-4 sm:grid-cols-2">
        {inProgress.map((w) => (
          <div key={w.title} className="rounded-2xl border border-tbp-border bg-tbp-surface p-6 flex flex-col gap-3">
            <div className="flex items-baseline justify-between gap-3">
              <p className="text-tbp-soft font-bold text-lg leading-snug">{w.title}</p>
              {w.note && <span className="text-tbp-muted text-[10px] uppercase tracking-widest shrink-0">{w.note}</span>}
            </div>
            {w.premise && <p className="text-tbp-muted text-sm leading-relaxed">{w.premise}</p>}
            <p className="text-tbp-muted text-xs">{w.status}</p>
            <div className="h-1 rounded-full bg-tbp-border overflow-hidden" aria-hidden>
              <div className="h-full rounded-full bg-tbp-teal/70" style={{ width: `${w.progress}%` }} />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
