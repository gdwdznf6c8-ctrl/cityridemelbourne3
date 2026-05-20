import { Link } from "@tanstack/react-router";
import { Info } from "lucide-react";

export function Footer() {
  return (
    <footer id="contact" className="bg-secondary text-secondary-foreground mt-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-14 grid gap-10 md:grid-cols-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-md bg-primary text-primary-foreground font-display">CR</span>
            <span className="font-display text-lg">CityRide Melbourne</span>
          </div>
          <p className="mt-3 text-sm text-secondary-foreground/70 max-w-xs">
            Melbourne's friendly local taxi network. Book in seconds, ride with confidence.
          </p>
        </div>
        <Col title="Company" links={["About us", "Careers", "Newsroom", "Sustainability"]} />
        <Col title="Riders" links={["Book a cab", "Fares", "Lost property", "Help centre"]} />
        <Col title="Drivers" links={["Drive with us", "Driver app", "Training", "Support"]} />
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 py-8">
          <div className="flex items-start gap-4 rounded-xl border border-white/10 bg-white/5 p-5">
            <Info className="h-5 w-5 shrink-0 text-primary mt-0.5" />
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-secondary-foreground/80 mb-1.5">Independent Service Notice</p>
              <p className="text-sm text-secondary-foreground/60 leading-relaxed">
                CityRide Melbourne is an independently owned and operated business registered under <span className="text-secondary-foreground/80 font-medium">ABN 61417984480</span>. We are not affiliated, associated, authorized, endorsed by, or in any way officially connected with any other taxi brands or companies in Melbourne, including but not limited to 13Cabs, Silver Service, Silvertop Taxis, or any other registered trademarks. All trademarks and brand names are the property of their respective owners.
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-5 flex flex-col sm:flex-row gap-3 items-center justify-between text-xs text-secondary-foreground/60">
          <p>© 2026 CityRide Melbourne. All rights reserved.</p>
          <nav className="flex flex-wrap gap-x-5 gap-y-2">
            <Link to="/collection-statement" className="hover:text-primary">Collection Statement</Link>
            <Link to="/privacy-policy" className="hover:text-primary">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-primary">Terms & Conditions</Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}

function Col({ title, links }: { title: string; links: string[] }) {
  return (
    <div>
      <h4 className="font-display text-sm uppercase tracking-wider mb-3">{title}</h4>
      <ul className="space-y-2 text-sm text-secondary-foreground/75">
        {links.map((l) => (
          <li key={l}><a href="#" className="hover:text-primary">{l}</a></li>
        ))}
      </ul>
    </div>
  );
}
