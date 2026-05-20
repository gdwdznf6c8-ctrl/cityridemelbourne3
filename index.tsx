import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { BookingWidget } from "@/components/site/BookingWidget";
import heroImg from "@/assets/hero-taxi.jpg";
import sedanImg from "@/assets/fleet-sedan.jpg";
import maxiImg from "@/assets/fleet-maxi.jpg";
import premiumImg from "@/assets/fleet-premium.jpg";
import phoneImg from "@/assets/app-phone.jpg";
import {
  Accessibility,
  Briefcase,
  Plane,
  ShieldCheck,
  Clock,
  CreditCard,
  Star,
} from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "CityRide Melbourne — Book a taxi 24/7 | 0447 008 587" },
      { name: "description", content: "Melbourne's friendly local taxi network. Book a cab online or call 0447 008 587. Sedans, maxi taxis, premium and wheelchair-accessible vehicles, 24/7." },
      { property: "og:title", content: "CityRide Melbourne — Book a taxi 24/7" },
      { property: "og:description", content: "Book a Melbourne taxi in seconds. 24/7 service, fixed fares, premium and accessible options." },
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main>
        <Hero />
        <Strip />
        <Services />
        <Fleet />
        <AppSection />
        <Testimonials />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}

function Hero() {
  return (
    <section id="book" className="relative overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <img src={heroImg} alt="Yellow taxi on a Melbourne street at dusk" className="h-full w-full object-cover" width={1600} height={1024} />
        <div className="absolute inset-0 bg-gradient-to-r from-secondary/85 via-secondary/60 to-transparent" />
      </div>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-20 md:py-28 grid lg:grid-cols-2 gap-10 items-center">
        <div className="text-secondary-foreground">
          <span className="inline-block rounded-full bg-primary text-primary-foreground px-3 py-1 text-xs font-semibold tracking-wide uppercase">Melbourne · 24/7</span>
          <h1 className="mt-5 text-5xl md:text-7xl text-secondary-foreground">
            Your city. <br />
            <span className="text-primary">Your ride.</span>
          </h1>
          <p className="mt-5 max-w-lg text-lg text-secondary-foreground/80">
            CityRide Melbourne gets you where you're going — safely, quickly and at a fair price. Thousands of cabs across greater Melbourne, every hour of the day.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="tel:0447008587" className="rounded-full bg-primary text-primary-foreground px-6 py-3 font-semibold hover:opacity-90">Call 0447 008 587</a>
            <a href="#book" className="rounded-full border border-white/30 text-secondary-foreground px-6 py-3 font-semibold hover:bg-white/10">Book now</a>
          </div>
        </div>
        <div className="lg:justify-self-end w-full lg:max-w-md">
          <BookingWidget />
        </div>
      </div>
    </section>
  );
}

function Strip() {
  const items = [
    { icon: ShieldCheck, label: "Fully accredited drivers" },
    { icon: Clock, label: "24/7 dispatch" },
    { icon: CreditCard, label: "Cashless & Cabcharge accepted" },
    { icon: Star, label: "4.8 ★ rider rating" },
  ];
  return (
    <section className="border-y border-border bg-muted">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-6 grid grid-cols-2 md:grid-cols-4 gap-6">
        {items.map(({ icon: Icon, label }) => (
          <div key={label} className="flex items-center gap-3 text-sm font-medium">
            <Icon className="h-5 w-5 text-primary" /> {label}
          </div>
        ))}
      </div>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 pb-5 -mt-2 text-xs text-muted-foreground text-center">
        We proudly accept <span className="font-semibold text-ink">Cabcharge</span> — cards, eTickets and FastCard.
      </div>
    </section>
  );
}

function Services() {
  const services = [
    { icon: Briefcase, title: "Corporate accounts", desc: "Streamlined billing and priority pickups for Melbourne businesses." },
    { icon: Plane, title: "Airport transfers", desc: "Fixed fares to and from Melbourne Airport, on time, every time." },
    { icon: Accessibility, title: "Wheelchair accessible", desc: "Maxi taxis with ramps and trained drivers across the metro." },
    { icon: Clock, title: "Pre-booked rides", desc: "Schedule a cab up to 30 days ahead — never miss a flight or meeting." },
  ];
  return (
    <section id="services" className="mx-auto max-w-7xl px-4 sm:px-6 py-20">
      <div className="max-w-2xl">
        <h2 className="text-4xl md:text-5xl">Built for the way Melbourne moves</h2>
        <p className="mt-4 text-muted-foreground text-lg">From St Kilda to Sunbury, school runs to silver service — there's a CityRide for every trip.</p>
      </div>
      <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {services.map(({ icon: Icon, title, desc }) => (
          <div key={title} className="group rounded-2xl border border-border p-6 hover:border-primary hover:shadow-lg transition">
            <div className="h-11 w-11 rounded-xl bg-primary/20 flex items-center justify-center group-hover:bg-primary transition">
              <Icon className="h-5 w-5 text-ink" />
            </div>
            <h3 className="mt-5 text-xl">{title}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Fleet() {
  const cars = [
    { img: sedanImg, name: "Standard sedan", desc: "Up to 4 passengers. The everyday CityRide." },
    { img: maxiImg, name: "Maxi & accessible", desc: "Up to 11 seats, wheelchair ramps available." },
    { img: premiumImg, name: "Silver service", desc: "Premium black sedans for corporate and special occasions." },
  ];
  return (
    <section id="fleet" className="bg-secondary text-secondary-foreground">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-20">
        <div className="flex items-end justify-between flex-wrap gap-4">
          <h2 className="text-4xl md:text-5xl">A cab for every trip</h2>
          <p className="text-secondary-foreground/70 max-w-md">All vehicles are regularly inspected, GPS-tracked and driven by accredited Melbourne locals.</p>
        </div>
        <div className="mt-12 grid md:grid-cols-3 gap-6">
          {cars.map((c) => (
            <article key={c.name} className="rounded-2xl bg-white/5 border border-white/10 overflow-hidden hover:bg-white/10 transition">
              <div className="aspect-[4/3] bg-white">
                <img src={c.img} alt={c.name} loading="lazy" width={1024} height={704} className="h-full w-full object-contain p-4" />
              </div>
              <div className="p-5">
                <h3 className="text-xl">{c.name}</h3>
                <p className="mt-2 text-sm text-secondary-foreground/70">{c.desc}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function AppSection() {
  return (
    <section id="app" className="mx-auto max-w-7xl px-4 sm:px-6 py-20 grid lg:grid-cols-2 gap-12 items-center">
      <div className="relative order-2 lg:order-1">
        <div className="absolute -inset-6 bg-primary/30 blur-3xl rounded-full -z-10" />
        <img
          src={phoneImg}
          alt="Happy passenger riding in a CityRide Melbourne taxi"
          loading="lazy"
          width={1024}
          height={1280}
          className="rounded-3xl w-full max-w-md mx-auto shadow-2xl object-cover aspect-[4/5]"
        />
      </div>
      <div className="order-1 lg:order-2">
        <span className="text-xs font-semibold uppercase tracking-wider text-primary">Why riders choose us</span>
        <h2 className="mt-3 text-4xl md:text-5xl">More than a ride home.</h2>
        <p className="mt-4 text-muted-foreground text-lg max-w-lg">
          Every CityRide trip is driven by an accredited Melbourne local who knows the laneways, the shortcuts and the late-night spots. Friendly faces, fair fares, and a cab whenever you need one.
        </p>
        <ul className="mt-6 space-y-3 text-sm">
          {[
            "Background-checked, locally accredited drivers",
            "Fixed airport fares — no surge pricing, ever",
            "Cards, mobile wallets and Cabcharge accepted",
            "Wheelchair-accessible maxi taxis on request",
          ].map((f) => (
            <li key={f} className="flex items-center gap-3"><span className="h-2 w-2 rounded-full bg-primary" /> {f}</li>
          ))}
        </ul>
        <div className="mt-7 flex flex-wrap gap-3">
          <a href="tel:0447008587" className="inline-flex items-center gap-2 rounded-full bg-primary text-primary-foreground px-6 py-3 font-semibold hover:opacity-90">Call 0447 008 587</a>
          <a href="#book" className="inline-flex items-center gap-2 rounded-full border border-border text-ink px-6 py-3 font-semibold hover:bg-muted">Book online</a>
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  const reviews = [
    { name: "Aisha · Carlton", text: "Booked at 5am for the airport, cab was outside in 6 minutes. Driver was lovely." },
    { name: "Marco · Fitzroy", text: "Use CityRide every Friday for date night. Booking online is so much easier than waving down a cab on Brunswick St." },
    { name: "Priya · Footscray", text: "Maxi taxi for our family of six — clean, on time, and the driver helped with the pram." },
  ];
  return (
    <section className="bg-muted">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-20">
        <h2 className="text-4xl md:text-5xl max-w-xl">Loved by Melburnians.</h2>
        <div className="mt-10 grid md:grid-cols-3 gap-5">
          {reviews.map((r) => (
            <figure key={r.name} className="rounded-2xl bg-card border border-border p-6">
              <div className="flex gap-0.5 text-primary">
                {Array.from({ length: 5 }).map((_, i) => <Star key={i} className="h-4 w-4 fill-current" />)}
              </div>
              <blockquote className="mt-3 text-foreground">"{r.text}"</blockquote>
              <figcaption className="mt-4 text-sm text-muted-foreground">{r.name}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

function CTA() {
  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 py-20">
      <div className="rounded-3xl bg-primary text-primary-foreground px-8 py-14 md:px-14 md:py-20 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative overflow-hidden">
        <div className="absolute -right-20 -bottom-20 h-72 w-72 rounded-full bg-secondary/10" />
        <div className="relative">
          <h2 className="text-4xl md:text-5xl max-w-xl">Need a cab right now?</h2>
          <p className="mt-3 max-w-lg text-ink/80">Call our Melbourne dispatch team or book online — we'll have a CityRide on the way in minutes.</p>
        </div>
        <div className="relative flex flex-wrap gap-3">
          <a href="tel:0447008587" className="rounded-full bg-secondary text-secondary-foreground px-6 py-3 font-semibold">Call 0447 008 587</a>
          <a href="#book" className="rounded-full border-2 border-secondary text-ink px-6 py-3 font-semibold hover:bg-secondary hover:text-secondary-foreground transition">Book online</a>
        </div>
      </div>
    </section>
  );
}
