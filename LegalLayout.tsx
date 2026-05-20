import { Link } from "@tanstack/react-router";

export function LegalLayout({
  title,
  intro,
  updated,
  children,
}: {
  title: string;
  intro: string;
  updated: string;
  children: React.ReactNode;
}) {
  return (
    <article className="bg-background">
      <header className="bg-secondary text-secondary-foreground">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 py-16 md:py-20">
          <Link to="/" className="text-xs uppercase tracking-wider text-primary font-semibold">← CityRide Melbourne</Link>
          <h1 className="mt-4 text-4xl md:text-5xl">{title}</h1>
          <p className="mt-4 max-w-2xl text-secondary-foreground/75">{intro}</p>
          <p className="mt-3 text-xs text-secondary-foreground/50">Last updated: {updated}</p>
        </div>
      </header>
      <div className="mx-auto max-w-4xl px-4 sm:px-6 py-14 md:py-20 prose-legal">
        {children}
      </div>
    </article>
  );
}

export function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mb-10">
      <h2 className="font-display text-2xl mb-3">{title}</h2>
      <div className="space-y-3 text-foreground/85 leading-relaxed text-[15px]">{children}</div>
    </section>
  );
}
