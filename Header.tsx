import { Link } from "@tanstack/react-router";
import { Phone } from "lucide-react";

export function Header() {
  return (
    <header className="sticky top-0 z-40 bg-background/90 backdrop-blur border-b border-border">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-md bg-primary text-primary-foreground font-display text-lg">CR</span>
          <span className="font-display text-lg tracking-tight">CityRide <span className="text-muted-foreground">Melbourne</span></span>
        </Link>
        <nav className="hidden md:flex items-center gap-7 text-sm font-medium">
          <a href="#book" className="hover:text-primary">Book</a>
          <a href="#services" className="hover:text-primary">Services</a>
          <a href="#fleet" className="hover:text-primary">Fleet</a>
          <a href="#app" className="hover:text-primary">App</a>
          <a href="#contact" className="hover:text-primary">Contact</a>
        </nav>
        <a
          href="tel:0447008587"
          className="inline-flex items-center gap-2 rounded-full bg-secondary text-secondary-foreground px-4 py-2 text-sm font-semibold hover:opacity-90"
        >
          <Phone className="h-4 w-4" /> 0447 008 587
        </a>
      </div>
    </header>
  );
}
