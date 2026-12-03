import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Dream World — A Doraemon Fan Tribute" },
      { name: "description", content: "A little world of magic, friendship, and endless imagination — a fan tribute to Doraemon and his gadgets." },
      { property: "og:title", content: "Dream World — A Doraemon Fan Tribute" },
      { property: "og:description", content: "A little world of magic, friendship, and endless imagination." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

/* Original dreamy mascot: a round cloud-robot with a star antenna. */
function Mascot({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 240 260" className={className} role="img" aria-label="A friendly round cloud-robot floating in the sky">
      <line x1="120" y1="38" x2="120" y2="70" className="stroke-sky-deep" strokeWidth="5" strokeLinecap="round" />
      <path d="M120 10 l7 15 16 2 -12 11 3 16 -14 -8 -14 8 3 -16 -12 -11 16 -2z" className="fill-sun" />
      <circle cx="120" cy="150" r="88" className="fill-primary" />
      <ellipse cx="120" cy="165" rx="66" ry="62" className="fill-cream" />
      <ellipse cx="92" cy="140" rx="12" ry="16" className="fill-foreground" />
      <ellipse cx="148" cy="140" rx="12" ry="16" className="fill-foreground" />
      <circle cx="96" cy="134" r="4" className="fill-cream" />
      <circle cx="152" cy="134" r="4" className="fill-cream" />
      <ellipse cx="72" cy="170" rx="11" ry="6" className="fill-accent" opacity=".7" />
      <ellipse cx="168" cy="170" rx="11" ry="6" className="fill-accent" opacity=".7" />
      <path d="M104 178 q16 16 32 0" className="stroke-foreground" strokeWidth="5" fill="none" strokeLinecap="round" />
      <rect x="96" y="204" width="48" height="10" rx="5" className="fill-sky" />
    </svg>
  );
}

function Cloud({ className = "", style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <svg viewBox="0 0 200 80" className={className} style={style} aria-hidden="true">
      <path d="M30 70 a25 25 0 0 1 5-49 a35 35 0 0 1 65-8 a30 30 0 0 1 55 15 a25 25 0 0 1 15 42z" className="fill-background" opacity=".9" />
    </svg>
  );
}

const stars = Array.from({ length: 18 }, (_, i) => ({ left: (i * 53) % 100, top: (i * 37) % 60, delay: (i % 6) * 0.5 }));

function Sky() {
  const [y, setY] = useState(0);
  useEffect(() => {
    const on = () => setY(window.scrollY);
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {stars.map((s, i) => (
        <span key={i} className="absolute h-1.5 w-1.5 rounded-full bg-background animate-twinkle" style={{ left: `${s.left}%`, top: `${s.top}%`, animationDelay: `${s.delay}s` }} />
      ))}
      <div style={{ transform: `translateY(${y * 0.3}px)` }} className="absolute inset-0">
        <Cloud className="absolute top-[12%] w-56 animate-drift" style={{ animationDuration: "70s" }} />
        <Cloud className="absolute top-[38%] w-40 animate-drift" style={{ animationDuration: "55s", animationDelay: "-30s" }} />
        <Cloud className="absolute top-[70%] w-72 animate-drift" style={{ animationDuration: "90s", animationDelay: "-60s" }} />
      </div>
    </div>
  );
}

type Gadget = { name: string; tagline: string; desc: string; art: ReactNode };
const ink = "stroke-foreground";
const gadgets: Gadget[] = [
  { name: "Anywhere Door", tagline: "Go anywhere, instantly", desc: "Open it, picture where you want to be, and step through — no travel time at all.",
    art: <svg viewBox="0 0 100 100"><rect x="30" y="12" width="40" height="78" rx="4" className="fill-[oklch(0.75_0.16_350)]" /><rect x="34" y="16" width="32" height="70" rx="2" className={ink} fill="none" strokeWidth="2" opacity=".3" /><circle cx="60" cy="54" r="4" className="fill-sun" /></svg> },
  { name: "Take-copter", tagline: "Fly through the sky", desc: "A tiny propeller you pop on your head to float above rooftops and clouds.",
    art: <svg viewBox="0 0 100 100"><rect x="15" y="34" width="70" height="7" rx="3.5" className="fill-sun" /><rect x="47" y="38" width="6" height="26" className="fill-sky-deep" /><ellipse cx="50" cy="68" rx="18" ry="7" className="fill-sun" /></svg> },
  { name: "Time Machine", tagline: "Visit past and future", desc: "A flying carpet-like platform hidden in a desk drawer, cruising the river of time.",
    art: <svg viewBox="0 0 100 100"><circle cx="50" cy="45" r="26" className="fill-sky" /><path d="M50 30 v15 l10 7" className={ink} strokeWidth="4" fill="none" strokeLinecap="round" /><rect x="18" y="74" width="64" height="9" rx="4.5" className="fill-sky-deep" /></svg> },
  { name: "Small Light", tagline: "Shrink anything", desc: "Shine its beam on an object — or yourself — and it becomes pocket-sized.",
    art: <svg viewBox="0 0 100 100"><path d="M55 40 L90 20 L90 80 L55 60z" className="fill-sun" opacity=".5" /><rect x="15" y="40" width="42" height="20" rx="6" className="fill-sky-deep" /><circle cx="78" cy="50" r="5" className="fill-primary" /></svg> },
  { name: "Memory Bread", tagline: "Learn by eating", desc: "Press a slice on any page to copy it, eat it, and remember every word — until digestion.",
    art: <svg viewBox="0 0 100 100"><path d="M22 40 q0-18 28-18 t28 18 v40 h-56z" className="fill-[oklch(0.82_0.1_70)]" /><path d="M28 44 q0-12 22-12 t22 12 v30 h-44z" className="fill-cream" /><path d="M36 50 h28 M36 58 h22 M36 66 h26" className={ink} strokeWidth="2.5" opacity=".4" /></svg> },
  { name: "4D Pocket", tagline: "Endless storage", desc: "A half-moon pocket that connects to a four-dimensional space holding every gadget.",
    art: <svg viewBox="0 0 100 100"><path d="M18 40 h64 a32 32 0 0 1 -64 0z" className="fill-background" /><path d="M18 40 h64 a32 32 0 0 1 -64 0z" className={ink} strokeWidth="3" fill="none" /><path d="M50 58 l3 6 7 1 -5 5 1 7 -6 -3 -6 3 1 -7 -5 -5 7 -1z" className="fill-sun" /></svg> },
];

function Index() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <nav className="fixed inset-x-4 top-4 z-50 mx-auto flex max-w-5xl items-center justify-between rounded-full glass px-5 py-2.5">
        <a href="#top" className="font-display text-lg font-semibold text-sky-deep">✦ Dream World</a>
        <div className="hidden gap-6 text-sm font-semibold sm:flex">
          <a href="#about" className="hover:text-primary">About</a>
          <a href="#gadgets" className="hover:text-primary">Gadgets</a>
        </div>
      </nav>

      <section id="top" className="relative flex min-h-screen items-center overflow-hidden bg-sky-gradient pt-24">
        <Sky />
        <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-6 md:grid-cols-2">
          <div className="text-center md:text-left">
            <span className="inline-block rounded-full glass px-4 py-1 text-xs font-bold uppercase tracking-widest text-sky-deep">A fan tribute</span>
            <h1 className="mt-5 text-5xl font-bold leading-tight text-foreground md:text-6xl">Welcome to Doraemon's <span className="text-primary">Dream World</span></h1>
            <p className="mt-5 text-lg text-muted-foreground">A little world of magic, friendship, and endless imagination.</p>
            <div className="mt-8 flex flex-wrap justify-center gap-3 md:justify-start">
              <a href="#about" className="rounded-full bg-primary px-7 py-3 font-bold text-primary-foreground shadow-soft transition hover:-translate-y-0.5">Explore the World</a>
              <a href="#gadgets" className="rounded-full glass px-7 py-3 font-bold text-sky-deep transition hover:-translate-y-0.5">Discover Gadgets</a>
            </div>
          </div>
          <div className="relative mx-auto w-72 md:w-96">
            <div className="absolute inset-6 rounded-full bg-accent/40 blur-3xl" />
            <Mascot className="relative w-full animate-bob drop-shadow-xl" />
          </div>
        </div>
      </section>

      <section id="about" className="relative bg-cream py-24">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 md:grid-cols-[2fr_3fr]">
          <div className="mx-auto w-64 rounded-[3rem] bg-sky-gradient p-8 shadow-soft md:w-full">
            <Mascot className="w-full animate-bob" />
          </div>
          <div>
            <p className="text-sm font-bold uppercase tracking-widest text-primary">About Doraemon</p>
            <h2 className="mt-2 text-4xl font-bold">A friend sent from the 22nd century</h2>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {[
                ["Story & origin", "Created by Fujiko F. Fujio in 1969, Doraemon is a robotic cat built in the future who travels back in time through a desk drawer."],
                ["Futuristic personality", "Kind, a little clumsy and easily flustered — he adores dorayaki and is famously terrified of mice."],
                ["Friendship with Nobita", "He lives with Nobita Nobi, a gentle but unlucky boy, and becomes his closest companion and protector."],
                ["His mission", "Sent by Nobita's descendant, Sewashi, to steer Nobita toward a brighter future — one gadget, and one lesson, at a time."],
              ].map(([t, d]) => (
                <div key={t} className="rounded-3xl glass p-5">
                  <h3 className="text-lg font-semibold text-sky-deep">{t}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{d}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="gadgets" className="bg-sky-gradient py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="text-center">
            <p className="text-sm font-bold uppercase tracking-widest text-sky-deep">From the 4D Pocket</p>
            <h2 className="mt-2 text-4xl font-bold">Magical Gadgets</h2>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {gadgets.map((g) => (
              <article key={g.name} className="group rounded-[2rem] glass p-6 transition duration-300 hover:-translate-y-2">
                <div className="flex h-40 items-center justify-center rounded-3xl bg-cream">
                  <div className="w-28 transition duration-500 group-hover:scale-110 group-hover:-rotate-6">{g.art}</div>
                </div>
                <h3 className="mt-5 text-xl font-semibold">{g.name}</h3>
                <p className="text-sm font-bold text-primary">{g.tagline}</p>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{g.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <footer className="bg-cream py-10 text-center text-sm text-muted-foreground">
        A non-commercial fan tribute. Doraemon © Fujiko-Pro. Illustrations are original artwork.
      </footer>
    </main>
  );
}
