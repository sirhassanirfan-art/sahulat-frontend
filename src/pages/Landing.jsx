import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Icon from "../components/Icon.jsx";
import ServiceArt from "../components/ServiceArt.jsx";
import HeroArt from "../components/HeroArt.jsx";
import Stepper from "../components/Stepper.jsx";
import CountUp from "../components/CountUp.jsx";
import { useFx } from "../components/Layout.jsx";
import { SERVICES, AREAS } from "../utils/services.js";

const NAV = [
  ["#services", "Services"],
  ["#how", "How it works"],
  ["#why", "Why Sahulat"],
  ["#faq", "FAQ"],
];

const STEPS = [
  { icon: "search", title: "Choose a service", text: "Pick home services, health, bills or tutoring and tell us your area." },
  { icon: "wallet", title: "Book and pay", text: "Pay from your Sahulat wallet in one tap. No cash handling." },
  { icon: "pin", title: "Track it live", text: "A verified provider accepts, heads over and you watch every stage." },
];

const FAQ = [
  { q: "How do I pay for a booking?", a: "Top up your Sahulat wallet once and pay for any booking with a single tap. The wallet balance in this app is simulated, so no real money moves." },
  { q: "Who are the providers?", a: "Every provider uploads documents and is checked by an admin before they can take any job, so you only meet verified people." },
  { q: "Which areas do you cover?", a: `Right now we cover ${AREAS.join(", ")}. Requests are matched to verified providers in your service and your area.` },
  { q: "Can I cancel a booking?", a: "Yes. You can cancel while a booking is still requested, accepted or on the way. Once work is in progress it can only be completed." },
];

const TICKER = [...SERVICES.map((s) => s.label), ...AREAS];

export default function Landing() {
  useFx();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const stats = [
    { value: SERVICES.length, label: "Service categories", icon: "sparkle" },
    { value: AREAS.length, label: "Areas covered", icon: "pin" },
    { value: 5, label: "Live tracking stages", icon: "clock" },
  ];

  return (
    <div className="min-h-screen overflow-x-clip">
      {/* ---------- Navbar ---------- */}
      <header className={`sticky top-0 z-40 transition duration-300 ${scrolled ? "glass shadow-[0_14px_40px_-18px_rgba(157,23,77,0.55)]" : ""}`}>
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5">
          <a href="#top" className="group flex items-center gap-2">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-brand to-brand-deep font-display text-lg font-extrabold text-gold shadow-glow transition duration-300 group-hover:-rotate-12 group-hover:scale-110">
              S
            </span>
            <span className="font-display text-2xl font-extrabold text-brand-deep transition duration-300 group-hover:text-brand">Sahulat</span>
          </a>
          <nav className="hidden items-center gap-8 md:flex">
            {NAV.map(([href, label]) => (
              <a key={href} href={href} className="link-grow text-sm font-semibold text-slate-700 transition hover:text-brand">
                {label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <Link to="/login" className="btn-ghost hidden sm:inline-flex">Log in</Link>
            <Link to="/register" className="btn">Get started</Link>
            <button
              className="grid h-10 w-10 place-items-center rounded-full bg-white text-slate-700 shadow-sm ring-1 ring-pink-200 transition active:scale-90 md:hidden"
              onClick={() => setOpen((v) => !v)}
              aria-label="Menu"
            >
              <Icon name={open ? "close" : "menu"} />
            </button>
          </div>
        </div>
        {open && (
          <div className="glass animate-rise mx-3 mb-3 grid gap-1 rounded-2xl p-3 md:hidden">
            {NAV.map(([href, label]) => (
              <a key={href} href={href} onClick={() => setOpen(false)} className="rounded-xl px-3 py-2.5 font-semibold text-slate-700 transition hover:bg-brand hover:text-white">
                {label}
              </a>
            ))}
            <Link to="/login" className="rounded-xl px-3 py-2.5 font-semibold text-brand transition hover:bg-brand-soft">Log in</Link>
          </div>
        )}
      </header>

      {/* ---------- Hero ---------- */}
      <section id="top" className="relative mesh">
        <span className="animate-morph pointer-events-none absolute -left-24 top-24 h-72 w-72 bg-gold/30 blur-3xl" aria-hidden="true" />
        <span className="animate-morph pointer-events-none absolute -right-20 top-0 h-96 w-96 bg-brand/25 blur-3xl" aria-hidden="true" />

        <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 pb-24 pt-12 lg:grid-cols-[1.05fr_1fr]">
          <div className="animate-rise">
            <span className="glass inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-sm font-bold text-brand-deep">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand opacity-70" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-brand" />
              </span>
              Live booking tracking is here
            </span>
            <h1 className="mt-6 text-5xl font-extrabold leading-[1.02] md:text-7xl">
              Everyday services,{" "}
              <span className="text-shine">one booking away.</span>
            </h1>
            <p className="mt-6 max-w-lg text-lg text-slate-700">
              Home services, health appointments, bills and tutoring. Pay from your Sahulat
              wallet and follow every step, live.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/register" className="btn px-7 py-3.5 text-base">
                Book a service <Icon name="arrow" className="h-4 w-4" />
              </Link>
              <Link to="/register" className="btn-ghost px-7 py-3.5 text-base">Offer your services</Link>
            </div>
            <div className="mt-10 flex flex-wrap gap-2">
              {["Live tracking", "Wallet payments", "Verified providers"].map((t) => (
                <span key={t} className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-sm font-semibold text-brand-deep shadow-sm ring-1 ring-pink-200 transition duration-300 hover:-translate-y-1 hover:bg-brand hover:text-white hover:shadow-glow">
                  <Icon name="check" className="h-3.5 w-3.5" /> {t}
                </span>
              ))}
            </div>
          </div>

          <div className="animate-rise" style={{ animationDelay: "150ms" }}>
            <div data-tilt className="mx-auto max-w-lg">
              <HeroArt />
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Marquee ---------- */}
      <section className="border-y-2 border-pink-200 bg-white/70 py-5 backdrop-blur">
        <div className="marquee">
          <div className="marquee-track">
            {[...TICKER, ...TICKER].map((t, i) => (
              <span key={i} className="mx-6 inline-flex items-center gap-3 font-display text-xl font-extrabold text-brand-deep/80 transition hover:text-brand">
                <Icon name="sparkle" className="h-5 w-5 text-gold" /> {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Stats ---------- */}
      <section className="mx-auto -mt-0 max-w-6xl px-4 pt-16">
        <div className="grid gap-4 sm:grid-cols-3">
          {stats.map((s, i) => (
            <div key={s.label} className="reveal" style={{ "--d": `${i * 120}ms` }}>
              <div className="card card-lift group flex items-center gap-4 p-6">
                <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-brand to-brand-deep text-white shadow-glow transition duration-500 group-hover:rotate-12 group-hover:scale-110">
                  <Icon name={s.icon} className="h-7 w-7" />
                </span>
                <div>
                  <p className="font-display text-4xl font-extrabold text-brand-deep">
                    <CountUp value={s.value} />
                  </p>
                  <p className="text-sm font-semibold text-slate-700">{s.label}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ---------- Services ---------- */}
      <section id="services" className="mx-auto max-w-6xl px-4 py-24">
        <div className="reveal max-w-xl">
          <p className="text-sm font-extrabold uppercase tracking-widest text-brand">Services</p>
          <h2 className="mt-2 text-4xl font-extrabold md:text-5xl">Everything in one app</h2>
          <p className="mt-3 text-slate-700">Pick a service. A verified provider in your area can accept it within minutes.</p>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((s, i) => (
            <div key={s.key} className="reveal" style={{ "--d": `${i * 110}ms` }}>
              <Link to="/register" className="group card card-lift flex h-full flex-col gap-4 p-4">
                <ServiceArt category={s.key} />
                <div>
                  <p className="font-display text-xl font-bold">{s.label}</p>
                  <p className="mt-1 text-sm text-slate-700">{s.blurb}</p>
                </div>
                <span className="mt-auto flex items-center gap-1 text-sm font-bold text-brand transition-all duration-300 group-hover:gap-3 group-hover:text-brand-deep">
                  Book now <Icon name="arrow" className="h-4 w-4" />
                </span>
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* ---------- How it works ---------- */}
      <section id="how" className="relative bg-gradient-to-b from-white/0 via-brand-soft/60 to-white/0 py-24">
        <div className="mx-auto max-w-6xl px-4">
          <div className="reveal mx-auto max-w-xl text-center">
            <p className="text-sm font-extrabold uppercase tracking-widest text-brand">How it works</p>
            <h2 className="mt-2 text-4xl font-extrabold md:text-5xl">Booked in three steps</h2>
          </div>
          <div className="relative mt-14 grid gap-8 md:grid-cols-3">
            <span className="absolute left-[16%] right-[16%] top-10 hidden border-t-2 border-dashed border-brand/40 md:block" aria-hidden="true" />
            {STEPS.map((s, i) => (
              <div key={s.title} className="reveal" style={{ "--d": `${i * 140}ms` }}>
                <div className="card card-lift group relative text-center">
                  <span className="absolute -top-4 left-1/2 grid h-8 min-w-8 -translate-x-1/2 place-items-center rounded-full bg-gold px-2 text-sm font-extrabold text-ink shadow-gold">
                    {i + 1}
                  </span>
                  <span className="mx-auto mt-4 grid h-16 w-16 place-items-center rounded-2xl bg-gradient-to-br from-brand to-brand-deep text-white shadow-glow transition duration-500 group-hover:-rotate-6 group-hover:scale-110">
                    <Icon name={s.icon} className="h-8 w-8" />
                  </span>
                  <p className="mt-5 font-display text-xl font-bold">{s.title}</p>
                  <p className="mt-2 text-sm text-slate-700">{s.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Bento ---------- */}
      <section id="why" className="mx-auto max-w-6xl px-4 py-20">
        <div className="reveal max-w-xl">
          <p className="text-sm font-extrabold uppercase tracking-widest text-brand">Why Sahulat</p>
          <h2 className="mt-2 text-4xl font-extrabold md:text-5xl">Every booking, step by step</h2>
          <p className="mt-3 text-slate-700">From the request to the final receipt, you always know where your booking stands.</p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          <div className="reveal lg:col-span-2">
            <div data-tilt className="card relative h-full overflow-hidden p-8 shadow-pink">
              <span className="animate-drift pointer-events-none absolute -right-10 -top-10 h-44 w-44 rounded-full bg-gold/30 blur-2xl" aria-hidden="true" />
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-display text-xl font-bold">Booking SH-2026-0001</p>
                  <p className="text-sm text-slate-600">AC servicing · DHA</p>
                </div>
                <span className="rounded-full bg-brand-soft px-3 py-1 text-xs font-extrabold text-brand-deep">Live</span>
              </div>
              <div className="mt-10">
                <Stepper status="In Progress" />
              </div>
            </div>
          </div>

          <div className="reveal" style={{ "--d": "120ms" }}>
            <div data-tilt className="relative h-full overflow-hidden rounded-3xl bg-gradient-to-br from-brand via-fuchsia-600 to-brand-deep p-7 text-white shadow-pink animate-gradient">
              <span className="animate-morph absolute -right-10 -top-10 h-40 w-40 bg-gold/40 blur-2xl" aria-hidden="true" />
              <Icon name="wallet" className="relative h-9 w-9 text-gold" />
              <p className="relative mt-8 font-display text-2xl font-bold">Wallet payments</p>
              <p className="relative mt-2 text-sm text-white/85">Top up once and pay for any booking in a single tap. No cash handling.</p>
            </div>
          </div>

          <div className="reveal" style={{ "--d": "80ms" }}>
            <div className="card card-lift group h-full">
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br from-brand to-pink-500 text-white shadow-md transition duration-300 group-hover:rotate-12 group-hover:scale-110">
                <Icon name="shieldCheck" className="h-6 w-6" />
              </span>
              <p className="mt-4 font-display text-xl font-bold">Verified providers</p>
              <p className="mt-1 text-sm text-slate-700">Every provider uploads documents and is checked by an admin before taking jobs.</p>
            </div>
          </div>

          <div className="reveal lg:col-span-2" style={{ "--d": "160ms" }}>
            <div className="card card-lift group h-full">
              <div className="flex items-center gap-3">
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br from-fuchsia-500 to-purple-700 text-white shadow-md transition duration-300 group-hover:-rotate-12 group-hover:scale-110">
                  <Icon name="pin" className="h-6 w-6" />
                </span>
                <div>
                  <p className="font-display text-xl font-bold">Matched by area</p>
                  <p className="text-sm text-slate-700">Requests reach verified providers in your service and your area.</p>
                </div>
              </div>
              <div className="mt-5 flex flex-wrap gap-2">
                {AREAS.map((a) => (
                  <span key={a} className="chip cursor-default">{a}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- FAQ ---------- */}
      <section id="faq" className="mx-auto max-w-3xl px-4 pb-24">
        <div className="reveal text-center">
          <p className="text-sm font-extrabold uppercase tracking-widest text-brand">FAQ</p>
          <h2 className="mt-2 text-4xl font-extrabold md:text-5xl">Quick answers</h2>
        </div>
        <div className="mt-10 grid gap-3">
          {FAQ.map((f, i) => (
            <div key={f.q} className="reveal" style={{ "--d": `${i * 80}ms` }}>
              <details className="faq rounded-2xl border-2 border-pink-200 bg-white p-5 transition duration-300 hover:-translate-y-0.5 hover:border-brand">
                <summary className="flex items-center justify-between gap-4 font-display text-lg font-bold">
                  {f.q}
                  <span className="faq-icon grid h-8 w-8 shrink-0 place-items-center rounded-full bg-brand-soft text-brand transition duration-300">
                    <Icon name="chevron" className="h-4 w-4" />
                  </span>
                </summary>
                <p className="faq-body mt-3 text-slate-700">{f.a}</p>
              </details>
            </div>
          ))}
        </div>
      </section>

      {/* ---------- CTA ---------- */}
      <section className="mx-auto max-w-6xl px-4 pb-24">
        <div className="reveal">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-brand via-fuchsia-600 to-brand-deep p-10 text-white animate-gradient md:p-16">
            <span className="animate-morph absolute -right-16 -top-16 h-72 w-72 bg-gold/35 blur-2xl" aria-hidden="true" />
            <span className="animate-morph absolute -bottom-20 -left-10 h-60 w-60 bg-white/15 blur-xl" aria-hidden="true" />
            <Icon name="sparkle" className="animate-twinkle absolute right-1/3 top-8 h-8 w-8 text-gold" />
            <div className="relative flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
              <div>
                <h2 className="text-4xl font-extrabold md:text-5xl">Ready when you are.</h2>
                <p className="mt-3 max-w-md text-white/90">Create a free account and book your first service in under two minutes.</p>
              </div>
              <Link to="/register" className="btn-gold px-8 py-4 text-base">
                Create free account <Icon name="arrow" className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Footer ---------- */}
      <footer className="border-t-2 border-pink-200 bg-white/70 backdrop-blur">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <p className="font-display text-2xl font-extrabold text-brand-deep">Sahulat</p>
            <p className="mt-2 max-w-xs text-sm text-slate-700">Everyday services, made simple. Book, pay and track in one place.</p>
          </div>
          <div>
            <p className="font-display font-bold">Explore</p>
            <ul className="mt-3 space-y-2 text-sm text-slate-700">
              {NAV.map(([href, label]) => (
                <li key={href}><a href={href} className="link-grow transition hover:text-brand">{label}</a></li>
              ))}
            </ul>
          </div>
          <div>
            <p className="font-display font-bold">Get started</p>
            <ul className="mt-3 space-y-2 text-sm text-slate-700">
              <li><Link to="/login" className="link-grow transition hover:text-brand">Log in</Link></li>
              <li><Link to="/register" className="link-grow transition hover:text-brand">Create account</Link></li>
            </ul>
          </div>
        </div>
        <p className="border-t border-pink-100 py-5 text-center text-xs text-slate-600">Sahulat. Everyday services, made simple.</p>
      </footer>
    </div>
  );
}