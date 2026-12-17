import Link from "next/link";
import { ButtonLink } from "@/components/ui/Button";
import { TractLine } from "@/components/ui/TractLine";

export default function NotFound() {
  return (
    <main className="relative grid min-h-dvh place-items-center overflow-hidden bg-white px-6">
      <TractLine className="pointer-events-none absolute -right-10 top-0 h-full text-brand-soft-strong" strokeWidth={14} />
      <div className="relative max-w-lg text-center">
        <p className="font-display text-7xl font-bold text-accent">404</p>
        <h1 className="type-h2 mt-4">This page isn&apos;t here</h1>
        <p className="type-lead mt-4">The link may be old or mistyped. Start from the home page or book an appointment.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <ButtonLink href="/">Go to home page</ButtonLink>
          <ButtonLink href="/contact#appointment" variant="outline">Book appointment</ButtonLink>
        </div>
        <p className="mt-8 text-sm text-muted">
          Looking for a condition? <Link href="/conditions" className="font-semibold text-accent-deep">See all conditions</Link>
        </p>
      </div>
    </main>
  );
}
