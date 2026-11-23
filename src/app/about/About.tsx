import { SEQUINS_BETA } from "@/data/sequinsBeta";
import { comingNext } from "@/data/books";

export default function About() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-16">
      {/* Intro */}
      <div className="grid gap-10 md:grid-cols-[1fr,280px] items-start mb-16">
        <div>
          <p className="text-tbp-teal text-xs font-bold uppercase tracking-widest mb-4">About</p>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight leading-tight mb-6">
            Building the things
            <br />
            <span className="gradient-text">I always needed.</span>
          </h1>
          <p className="text-tbp-muted text-lg leading-relaxed mb-4">
            I&apos;m Bradley Dion: writer, builder, and founder of The Bradley Project. I&apos;m queer, I live in Portland, and I make
            the things I wished already existed.
          </p>
          <p className="text-tbp-muted text-lg leading-relaxed">
            The Bradley Project started as the name on my poetry books. Today it&apos;s a small Portland company with two things going:
            an app and a shelf of books.
          </p>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/headshot.jpeg"
          alt="Bradley Dion"
          className="w-full max-w-[280px] aspect-[3/4] object-cover rounded-3xl border border-tbp-border"
        />
      </div>

      <div className="h-px bg-tbp-border mb-16" />

      {/* Two things */}
      <div className="grid gap-6 sm:grid-cols-2 mb-16">
        <div className="rounded-2xl border border-tbp-teal/30 bg-tbp-teal/5 p-7">
          <p className="text-tbp-teal text-[11px] font-bold uppercase tracking-widest mb-3">Sequins</p>
          <h2 className="font-bold text-xl text-tbp-soft mb-3">An app for the drag scene</h2>
          <p className="text-tbp-muted text-sm leading-relaxed mb-5">
            Drag runs on group chats and word of mouth. Sequins puts it in one place: fans find shows and tip, performers get booked
            and paid, and hosts sell tickets and run the door. Live on iPhone and Android since November 2026.
          </p>
          <div className="flex flex-wrap gap-3 text-sm">
            <a href="/sequins" className="text-tbp-teal font-semibold hover:opacity-80">About Sequins →</a>
            <a href={SEQUINS_BETA.appStoreUrl} className="text-tbp-muted hover:text-tbp-soft">App Store</a>
            <a href={SEQUINS_BETA.playStoreUrl} className="text-tbp-muted hover:text-tbp-soft">Google Play</a>
          </div>
        </div>
        <div className="rounded-2xl border border-tbp-violet/30 bg-tbp-violet/5 p-7">
          <p className="text-tbp-violet text-[11px] font-bold uppercase tracking-widest mb-3">Books</p>
          <h2 className="font-bold text-xl text-tbp-soft mb-3">Poetry, lyrics and fiction</h2>
          <p className="text-tbp-muted text-sm leading-relaxed mb-5">
            Four collections of poetry and song lyrics and the novel <em>Letters From Dale</em>. Next up is{" "}
            <em>{comingNext.title}</em>, now in final edits, with more novels in the works.
          </p>
          <a href="/books" className="text-tbp-violet font-semibold text-sm hover:opacity-80">See the books →</a>
        </div>
      </div>

      <p className="text-tbp-muted text-sm italic mb-16">
        Someday: a queer-led creative space in Portland, with coffee, studios, and room to make things.
      </p>

      {/* CTA */}
      <div className="rounded-2xl border border-tbp-border bg-tbp-surface p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div>
          <h3 className="font-bold text-xl mb-1">Say hello</h3>
          <p className="text-tbp-muted text-sm">Questions about Sequins, partnerships, books or press.</p>
        </div>
        <a href="/contact" className="shrink-0 px-6 py-3 rounded-full bg-tbp-teal text-tbp-bg font-semibold text-sm hover:opacity-90 transition">
          Get in Touch →
        </a>
      </div>
    </div>
  );
}
