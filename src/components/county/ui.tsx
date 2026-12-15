import type { ReactNode } from "react";

// Shared look of the City Stack pages (county hub, city pages).
export const primaryBtn =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-gold px-6 py-3 font-heading text-sm font-bold text-navy transition hover:bg-gold-warm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 motion-reduce:transition-none";
export const ghostLight =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-md border border-primary-foreground/40 px-6 py-3 font-heading text-sm font-semibold text-primary-foreground transition hover:border-gold hover:text-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold motion-reduce:transition-none";

export const Eyebrow = ({
  children,
  light,
  center,
}: {
  children: ReactNode;
  light?: boolean;
  center?: boolean;
}) => (
  <p
    className={`font-heading text-xs font-semibold uppercase tracking-[0.22em] ${light ? "text-gold" : "text-gold-warm"}${center ? " text-center" : ""}`}
  >
    <span aria-hidden className="mr-3 inline-block h-px w-8 align-middle bg-gold" />
    {children}
    {center && <span aria-hidden className="ml-3 inline-block h-px w-8 align-middle bg-gold" />}
  </p>
);
